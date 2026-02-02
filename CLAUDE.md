# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Neovim plugin filter for the ddu.vim ecosystem. It removes duplicate items from ddu sources based on their `item.action.path` value. Written in TypeScript, runs on Deno via the Denops framework.

## Commands

```bash
deno task check      # Type-check TypeScript
deno task lint       # Lint
deno task lint-fix   # Lint with auto-fix
deno task fmt        # Format code
deno task test       # Run tests (deno test -A --doc --parallel --shuffle)
deno task cache      # Install/reload dependencies
```

## Architecture

Single-filter plugin following the ddu.vim filter convention:

- `denops/@ddu-filters/deduplicate_path/main.ts` — The filter implementation. Exports a `Filter` class extending `BaseFilter` from `@shougo/ddu-vim`. The `filter()` method deduplicates items using a `Map` keyed by `item.action.path` (last occurrence wins).
- `denops/@ddu-filters/deduplicate_path/deno.json` — Package-level Deno config with dependencies (`@denops/std`, `@shougo/ddu-vim`).
- `deno.jsonc` — Root workspace config defining tasks and workspace members.

The filter takes no user-configurable parameters (`Params` is `Record<string, never>`).

## Notes

- The workspace member in `deno.jsonc` references `./denops/@ddu-filters/remove-duplication` but the actual directory is `./denops/@ddu-filters/deduplicate_path`. The package name in `deno.json` is also `@shougo/ddu-filter-sorter_reversed` which appears to be a copy-paste artifact.
- Source imports reference `@shougo/ddu-vim@~6.1.0` directly via JSR URLs, while `deno.json` declares `@shougo/ddu-vim@~11.0.0` in imports. These version references are inconsistent.
