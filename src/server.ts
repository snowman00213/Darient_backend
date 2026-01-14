import { ENV } from "./config/env";
import { AppDataSource } from "./db/dataSource";
import { buildApp } from "./app";

async function main() {
  await AppDataSource.initialize();
  const app = buildApp();

  app.listen(ENV.PORT, () => {
    console.log(`API running on http://localhost:${ENV.PORT}`);
  });
}

main().catch((e) => {
  console.error("Failed to start:", e);
  process.exit(1);
});
