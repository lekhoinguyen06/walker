import type { CommandType } from "./command";
import type { ActionType } from "./action";

export interface HookType {
  handler?: (action: ActionType, ctx: ContextType) => Promise<string | void>;
}

export interface CommandWithHooksAndHandlerType extends CommandType {
  beforeHooks?: HookType[];
  handler?: (
    action: ActionType,
    context: ContextType,
  ) => Promise<string | void>;
  afterHooks?: HookType[];
}

export interface ContextType {
  baseUrl: string;
  commands: CommandWithHooksAndHandlerType[];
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
