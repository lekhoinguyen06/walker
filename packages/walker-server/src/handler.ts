import { docsController, specsController } from "./routes/docs/docs.controller";
import { healthController } from "./routes/health/health.controller";
import { walkController } from "./routes/walk/walk.controller";

export const handler = {
  walk: walkController,
  health: healthController,
  docs: docsController,
  specs: specsController,
};
