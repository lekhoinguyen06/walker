import { StatusError, type IRequestStrict } from "itty-router";
import {
  WalkRequestBodySchema,
  WalkResponseBodySchema,
  type WalkRequestBodyDTO,
  type WalkResponseBodyDTO,
} from "./walk.dto";
import { ActionSchema } from "walker-shared";
import type { ErrorResponseDTO } from "../../shared/dtos/res.dto";
import { walker_skill_all$4535 } from "walker-skill";
import type { AI } from "../../shared/types/ai.type";

type WalkRequestType = {
  content: WalkRequestBodyDTO | undefined;
  ai: AI;
} & IRequestStrict;

export const walkController = async (req: WalkRequestType) => {
  try {
    const parsedBody = WalkRequestBodySchema.safeParse(req.content);
    const ai = req.ai;

    if (!parsedBody.success) {
      throw new StatusError(400, {
        status: 400,
        message: JSON.parse(parsedBody.error.message),
        error: parsedBody.error.message,
      } satisfies ErrorResponseDTO);
    }

    const response = await ai.walk(parsedBody.data);

    const parsedResponse = WalkResponseBodySchema.safeParse(response);

    if (!parsedResponse.success) {
      throw new StatusError(500, {
        status: 500,
        message: "Invalid response from AI",
        error: parsedResponse.error.message,
      } satisfies ErrorResponseDTO);
    }

    return response;
  } catch (error) {
    throw new StatusError(500, {
      status: 500,
      message: "Internal server error",
      error: (error as Error).message,
    } satisfies ErrorResponseDTO);
  }
};
