import type { RequestHandler } from "itty-router";
import type { AI } from "../shared/types/ai.type";

type RequestWithAI = {
  ai: AI;
};

export function withAI(ai: AI): RequestHandler<RequestWithAI> {
  return async (req) => {
    req.ai = ai;
  };
}
