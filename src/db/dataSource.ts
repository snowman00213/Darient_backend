import "reflect-metadata";
import { DataSource } from "typeorm";
import { ENV } from "../config/env";
import { Lugar } from "../entities/Lugar";
import { Espacio } from "../entities/Espacio";
import { Reserva } from "../entities/Reserva";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: ENV.DB_HOST,
  port: ENV.DB_PORT,
  username: ENV.DB_USER,
  password: ENV.DB_PASSWORD,
  database: ENV.DB_NAME,
  synchronize: true, // OK for test; in real prod use migrations
  logging: false,
  entities: [Lugar, Espacio, Reserva],
});
