import { AppDataSource } from "../db/dataSource";
import { Reserva } from "../entities/Reserva";
import { Espacio } from "../entities/Espacio";
import { HttpError } from "../utils/httpError";

function timeToMinutes(t: string): number {
  const [hh, mm] = t.split(":").map(Number);
  return hh * 60 + mm;
}

function overlaps(
  aStart: string,
  aEnd: string,
  bStart: string,
  bEnd: string
): boolean {
  // [start, end) overlap check
  const as = timeToMinutes(aStart);
  const ae = timeToMinutes(aEnd);
  const bs = timeToMinutes(bStart);
  const be = timeToMinutes(bEnd);
  return as < be && bs < ae;
}

function weekRange(dateStr: string): { start: Date; end: Date } {
  const d = new Date(dateStr + "T00:00:00Z");
  const day = d.getUTCDay(); // 0 Sun .. 6 Sat
  const diffToMon = (day + 6) % 7; // Mon=0
  const start = new Date(d);
  start.setUTCDate(d.getUTCDate() - diffToMon);
  start.setUTCHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 7);
  return { start, end };
}

export async function createReserva(input: {
  espacioId: string;
  emailCliente: string;
  fechaDeReserva: string;
  horaInicio: string;
  horaFin: string;
}) {
  if (timeToMinutes(input.horaFin) <= timeToMinutes(input.horaInicio)) {
    throw new HttpError(400, "horaFin must be after horaInicio");
  }

  const espacioRepo = AppDataSource.getRepository(Espacio);
  const reservaRepo = AppDataSource.getRepository(Reserva);

  const espacio = await espacioRepo.findOne({ where: { id: input.espacioId } });
  if (!espacio) throw new HttpError(404, "Espacio not found");

  // Rule 1: no overlap for same espacio on same date
  const existing = await reservaRepo.find({
    where: {
      espacioId: input.espacioId,
      fechaDeReserva: input.fechaDeReserva,
      estado: "active",
    },
  });

  for (const r of existing) {
    if (overlaps(input.horaInicio, input.horaFin, r.horaInicio, r.horaFin)) {
      throw new HttpError(409, "Time conflict for this espacio");
    }
  }

  // Rule 2: max 3 active reservations per week for same email
  const { start, end } = weekRange(input.fechaDeReserva);
  const startStr = start.toISOString().slice(0, 10);
  const endStr = end.toISOString().slice(0, 10);

  const count = await reservaRepo
    .createQueryBuilder("r")
    .where("r.emailCliente = :email", { email: input.emailCliente })
    .andWhere("r.estado = :estado", { estado: "active" })
    .andWhere("r.fechaDeReserva >= :start AND r.fechaDeReserva < :end", {
      start: startStr,
      end: endStr,
    })
    .getCount();

  if (count >= 3) {
    throw new HttpError(
      409,
      "Client reached weekly limit (max 3 active reservations per week)"
    );
  }

  const reserva = reservaRepo.create({
    ...input,
    lugarId: espacio.lugarId, // denormalized (optional in spec) — we include it
    estado: "active",
  });

  return await reservaRepo.save(reserva);
}
