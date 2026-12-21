import type {
  WalkRequestBodyDTO,
  WalkResponseBodyDTO,
} from "../../routes/walk/walk.dto";

export type AI = {
  walk: (body: WalkRequestBodyDTO) => Promise<WalkResponseBodyDTO>;
  health: () => Promise<string>;
};
