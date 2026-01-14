import { Router } from "express";
import { AppDataSource } from "../db/dataSource";
import { Lugar } from "../entities/Lugar";
import { LugarCreateSchema } from "./schemas";
import { HttpError } from "../utils/httpError";

export const lugaresRouter = Router();

lugaresRouter.post("/", async (req, res) => {
  const data = LugarCreateSchema.parse(req.body);
  const repo = AppDataSource.getRepository(Lugar);
  const lugar = repo.create(data);
  res.status(201).json(await repo.save(lugar));
});

lugaresRouter.get("/", async (_req, res) => {
  const repo = AppDataSource.getRepository(Lugar);
  res.json(await repo.find());
});

lugaresRouter.get("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository(Lugar);
  const lugar = await repo.findOne({ where: { id: req.params.id } });
  if (!lugar) throw new HttpError(404, "Lugar not found");
  res.json(lugar);
});

lugaresRouter.put("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository(Lugar);
  const lugar = await repo.findOne({ where: { id: req.params.id } });
  if (!lugar) throw new HttpError(404, "Lugar not found");
  const data = LugarCreateSchema.partial().parse(req.body);
  Object.assign(lugar, data);
  res.json(await repo.save(lugar));
});

lugaresRouter.delete("/:id", async (req, res) => {
  const repo = AppDataSource.getRepository(Lugar);
  const lugar = await repo.findOne({ where: { id: req.params.id } });
  if (!lugar) throw new HttpError(404, "Lugar not found");
  await repo.remove(lugar);
  res.status(204).send();
});
