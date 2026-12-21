import { AutoRouter, withContent } from "itty-router";
import { handler } from "./handler";
import { withAI } from "./middlewares/ai.middleware";
import type { AI } from "./shared/types/ai.type";

const router = AutoRouter();

type WalkerServerType = {
  handler: (request: Request) => Promise<Response>;
};

type WalkerServerProps = {
  ai?: AI;
};

export function createWalker(props: WalkerServerProps): WalkerServerType {
  const ai = props.ai;

  router.get("/api/walker/", () => {
    return "Walk the web, walk the Earth!";
  });

  ai && router.get("/api/walker/health", withAI(ai), handler.health);
  ai && router.post("/api/walker/walk", withContent, withAI(ai), handler.walk);
  router.get("/api/walker/specs", handler.specs);
  router.get("/api/walker/docs", handler.docs);

  return {
    handler: router.fetch,
  };
}
