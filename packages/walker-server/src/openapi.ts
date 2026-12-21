import { createDocument, type oas31 } from "zod-openapi";
import {
  MessageResponseSchema,
  type MessageResponseDTO,
} from "./shared/dtos/res.dto";
import {
  WalkRequestBodySchema,
  WalkResponseBodySchema,
  type WalkResponseBodyDTO,
} from "./routes/walk/walk.dto";

export type OpenAPIDocument = ReturnType<typeof createDocument>;

export const openapiDocument: OpenAPIDocument = createDocument({
  openapi: "3.1.0",
  info: {
    title: "Walker Server API",
    version: "0.1.0",
  },
  paths: {
    "/api/walker/health": {
      get: {
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": {
                schema: MessageResponseSchema,
                example: {
                  status: 200,
                  message: "Hello, Walkers!",
                } as MessageResponseDTO,
              },
            },
          },
        },
      },
    },
    "/api/walker/walk": {
      post: {
        requestBody: {
          content: {
            "application/json": {
              schema: WalkRequestBodySchema,
              // TODO: add an example from mock
              example: {},
            },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": {
                schema: WalkResponseBodySchema,
                example: {
                  command: {
                    _tag: "command",
                    actionKey: "click",
                    message: "Clicking the start button to begin the tour.",
                    itemId: "app::button",
                    body: {},
                  },
                } satisfies WalkResponseBodyDTO,
              },
            },
          },
        },
      },
    },
  },
});
