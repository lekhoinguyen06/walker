import { StatusError, type IRequestStrict } from "itty-router";
import type {
  ErrorResponseDTO,
  MessageResponseDTO,
} from "../../shared/dtos/res.dto";
import type { AI } from "../../shared/types/ai.type";

type HealthRequestType = {
  ai: AI;
} & IRequestStrict;

export const healthController = async (req: HealthRequestType) => {
  try {
    const response = await req.ai.health();

    return {
      status: 200,
      message: response,
    } satisfies MessageResponseDTO;
  } catch (error) {
    throw new StatusError(500, {
      status: 500,
      message: "Internal server error",
      error: (error as Error).message,
    } satisfies ErrorResponseDTO);
  }
};
