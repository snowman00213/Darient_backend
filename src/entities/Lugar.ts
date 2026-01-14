import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Espacio } from "./Espacio";

@Entity({ name: "lugares" })
export class Lugar {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 120 })
  nombre!: string;

  // simple coords (lat/lng)
  @Column({ type: "double precision" })
  lat!: number;

  @Column({ type: "double precision" })
  lng!: number;

  @OneToMany(() => Espacio, (e) => e.lugar)
  espacios!: Espacio[];
}
