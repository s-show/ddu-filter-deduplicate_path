import { type DduItem, } from "jsr:@shougo/ddu-vim@~6.1.0/types";
import { BaseFilter } from "jsr:@shougo/ddu-vim@~6.1.0/filter";
import type { Denops } from "@denops/std";

type Params = Record<string, never>;

export class Filter extends BaseFilter<Params> {
  override async filter(args: {
    denops: Denops;
    items: DduItem[];
  }): Promise<DduItem[]> {

    return Promise.resolve(
      Array.from(
        new Map(
          args.items.map((item) => [item.action.path, item])
        ).values()
      )
    );
  }

  override params(): Params {
    return {};
  }
}
