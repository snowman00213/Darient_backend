import { Router } from "express";
import { AppDataSource } from "../db/dataSource";
import { Espacio } from "../entities/Espacio";
import { EspacioCreateSchema } from "./schemas";
import { HttpError } from "../utils/httpError";

export const espaciosRouter = Router();

espaciosRouter.post("/", async (req, res) => {
  const data = EspacioCreateSchema.parse(req.body);
  const repo = AppDataSource.getRepository(Espacio);
  const espacio = repo.create({
    ...data,
    referencia: data.referencia ?? null,
    descripcion: data.descripcion ?? null,
  });
  res.status(201).json(await repo.save(espacio));
});

espaciosRouter.get("/", async (_req, res) => {
  const repo = AppDataSource.getRepository(Espacio);
  res.json(await repo.find());
});

espaciosRouter.get("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository(Espacio);
  const espacio = await repo.findOne({ where: { id: req.params.id } });
  if (!espacio) throw new HttpError(404, "Espacio not found");
  res.json(espacio);
});

espaciosRouter.put("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository(Espacio);
  const espacio = await repo.findOne({ where: { id: req.params.id } });
  if (!espacio) throw new HttpError(404, "Espacio not found");

  const data = EspacioCreateSchema.partial().parse(req.body);
  Object.assign(espacio, {
    ...data,
    referencia: data.referencia ?? espacio.referencia,
    descripcion: data.descripcion ?? espacio.descripcion,
  });

  res.json(await repo.save(espacio));
});

espaciosRouter.delete("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository(Espacio);
  const espacio = await repo.findOne({ where: { id: req.params.id } });
  if (!espacio) throw new HttpError(404, "Espacio not found");
  await repo.remove(espacio);
  res.status(204).send();
});
