import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Index,
} from "typeorm";
import { Espacio } from "./Espacio";

@Entity({ name: "reservas" })
export class Reserva {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index()
  @Column({ type: "uuid" })
  espacioId!: string;

  @ManyToOne(() => Espacio, (e) => e.reservas, { onDelete: "CASCADE" })
  @JoinColumn({ name: "espacioId" })
  espacio!: Espacio;

  // optional denormalized lugarId (bonus from spec)
  @Index()
  @Column({ type: "uuid", nullable: true })
  lugarId!: string | null;

  @Index()
  @Column({ type: "varchar", length: 180 })
  emailCliente!: string;

  // ISO date (YYYY-MM-DD)
  @Column({ type: "date" })
  fechaDeReserva!: string;

  // store HH:mm
  @Column({ type: "varchar", length: 5 })
  horaInicio!: string;

  @Column({ type: "varchar", length: 5 })
  horaFin!: string;

  // status to support "active" restriction
  @Index()
  @Column({ type: "varchar", length: 20, default: "active" })
  estado!: "active" | "cancelled";
}
