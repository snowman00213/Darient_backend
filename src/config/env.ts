import dotenv from "dotenv";
dotenv.config();

function must(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var: ${name}`);
  return v;
}

export const ENV = {
  PORT: Number(process.env.PORT ?? "3000"),
  API_KEY: must("API_KEY"),

  DB_HOST: must("DB_HOST"),
  DB_PORT: Number(process.env.DB_PORT ?? "5432"),
  DB_USER: must("DB_USER"),
  DB_PASSWORD: must("DB_PASSWORD"),
  DB_NAME: must("DB_NAME"),

  NODE_ENV: process.env.NODE_ENV ?? "development",
};
