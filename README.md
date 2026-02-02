# ddu-filter-deduplicate_path

A [ddu.vim](https://github.com/Shougo/ddu.vim) filter that removes duplicate items based on `item.action.path`.

Useful when combining multiple sources where the same file path may appear more than once. When duplicates exist, the last occurrence is kept.

## Requirements

- [Deno](https://deno.land/)
- [denops.vim](https://github.com/vim-denops/denops.vim)
- [ddu.vim](https://github.com/Shougo/ddu.vim)

## Installation

Install with your preferred plugin manager.

Example (lazy.nvim):

```lua
{ "s-show/ddu-filter-deduplicate_path" }
```

## Usage

Add `deduplicate_path` to your ddu filter configuration.

```vim
call ddu#custom#patch_global(#{
  \   sourceOptions: #{
  \     _: #{
  \       matchers: ['matcher_fzf'],
  \       filters: ['deduplicate_path'],
  \     },
  \   },
  \ })
```

```lua
vim.fn['ddu#custom#patch_global']({
  sourceOptions = {
    _ = {
      matchers = { 'matcher_fzf' },
      filters = { 'deduplicate_path' },
    },
  },
})
```

## Params

None.

## License

MIT
