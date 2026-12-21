import type { CommandType } from "./command.dto";
import type { ActionType } from "./action.dto";

export interface HookType {
  handler?: (action: CommandType, ctx: ContextType) => Promise<string | void>;
}

export interface ActionWithHooksAndHandlerType extends ActionType {
  beforeHooks?: HookType[];
  handler?: (
    action: CommandType,
    context: ContextType,
  ) => Promise<string | void>;
  afterHooks?: HookType[];
}

export interface ContextType {
  baseUrl: string;
  actions: ActionWithHooksAndHandlerType[];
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
