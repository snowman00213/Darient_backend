import { beforeAll, afterAll, expect, test } from "vitest";
import request from "supertest";
import { AppDataSource } from "../src/db/dataSource";
import { buildApp } from "../src/app";
import { ENV } from "../src/config/env";

const app = buildApp();

beforeAll(async () => {
  await AppDataSource.initialize();
});

afterAll(async () => {
  await AppDataSource.destroy();
});

test("health requires api key", async () => {
  const res = await request(app).get("/health");
  expect(res.status).toBe(401);
});

test("create lugar -> espacio -> reserva", async () => {
  const key = ENV.API_KEY;

  const lugar = await request(app)
    .post("/lugares")
    .set("x-api-key", key)
    .send({ nombre: "HQ", lat: 8.98, lng: -79.52 });
  expect(lugar.status).toBe(201);

  const espacio = await request(app)
    .post("/espacios")
    .set("x-api-key", key)
    .send({
      lugarId: lugar.body.id,
      nombre: "Sala A",
      capacidad: 6,
      referencia: "Piso 2",
    });
  expect(espacio.status).toBe(201);

  const reserva = await request(app)
    .post("/reservas")
    .set("x-api-key", key)
    .send({
      espacioId: espacio.body.id,
      emailCliente: "client@test.com",
      fechaDeReserva: "2026-01-13",
      horaInicio: "10:00",
      horaFin: "11:00",
    });
  expect(reserva.status).toBe(201);

  const list = await request(app)
    .get("/reservas?page=1&pageSize=10")
    .set("x-api-key", key);
  expect(list.status).toBe(200);
  expect(list.body.data.length).toBeGreaterThan(0);
});
