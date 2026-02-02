# ddu-filter-deduplicate_path

ddu.vim のフィルターで、`item.action.path` が重複するアイテムを除去します。

複数のソースを組み合わせて使用する際に、同じファイルパスを持つアイテムが重複して表示されるのを防ぎます。同一パスのアイテムが複数存在する場合、最後に出現したものが残ります。

## 必要要件

- [Deno](https://deno.land/)
- [denops.vim](https://github.com/vim-denops/denops.vim)
- [ddu.vim](https://github.com/Shougo/ddu.vim)

## インストール

お使いのプラグインマネージャーでインストールしてください。

例 (lazy.nvim):

```lua
{ "s-show/ddu-filter-deduplicate_path" }
```

## 使い方

ddu の設定で `matchers` や `sorters` と同様にフィルターとして指定します。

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

## パラメータ

なし。

## ライセンス

MIT
