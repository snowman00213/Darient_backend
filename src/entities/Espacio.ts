import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  Index,
} from "typeorm";
import { Lugar } from "./Lugar";
import { Reserva } from "./Reserva";

@Entity({ name: "espacios" })
export class Espacio {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Index()
  @Column({ type: "uuid" })
  lugarId!: string;

  @ManyToOne(() => Lugar, (l) => l.espacios, { onDelete: "CASCADE" })
  @JoinColumn({ name: "lugarId" })
  lugar!: Lugar;

  @Column({ type: "varchar", length: 120 })
  nombre!: string;

  @Column({ type: "varchar", length: 120, nullable: true })
  referencia!: string | null;

  @Column({ type: "int" })
  capacidad!: number;

  @Column({ type: "text", nullable: true })
  descripcion!: string | null;

  @OneToMany(() => Reserva, (r) => r.espacio)
  reservas!: Reserva[];
}
