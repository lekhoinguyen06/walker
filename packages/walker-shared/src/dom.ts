import type { CommandType } from "./command";
import type { ActionType } from "./action";

export interface HookType {
  handler?: (action: CommandType, ctx: ContextType) => Promise<string | void>;
}

export interface CommandWithHooksAndHandlerType extends ActionType {
  beforeHooks?: HookType[];
  handler?: (
    action: CommandType,
    context: ContextType,
  ) => Promise<string | void>;
  afterHooks?: HookType[];
}

export interface ContextType {
  baseUrl: string;
  actions: CommandWithHooksAndHandlerType[];
  globalHooks?: {
    beforeHooks?: HookType[];
    afterHooks?: HookType[];
  };
  historyWindowSize?: number;
  gapTimeMs?: number;
  maxRetryCount?: number;
}

export interface UserType {
  prompt: string;
}
