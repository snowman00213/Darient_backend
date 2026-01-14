import { z } from "zod";

export const LugarCreateSchema = z.object({
  nombre: z.string().min(1),
  lat: z.number(),
  lng: z.number(),
});

export const EspacioCreateSchema = z.object({
  lugarId: z.string().uuid(),
  nombre: z.string().min(1),
  referencia: z.string().optional().nullable(),
  capacidad: z.number().int().positive(),
  descripcion: z.string().optional().nullable(),
});

export const ReservaCreateSchema = z.object({
  espacioId: z.string().uuid(),
  emailCliente: z.string().email(),
  fechaDeReserva: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  horaInicio: z.string().regex(/^\d{2}:\d{2}$/),
  horaFin: z.string().regex(/^\d{2}:\d{2}$/),
});

export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
});
