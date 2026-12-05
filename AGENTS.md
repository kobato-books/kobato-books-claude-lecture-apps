<!-- 作成：🐾Claude（クロ）🐾 2026-12-05 -->
<!-- 更新：🐾Claude（クロ）🐾 2026-12-05 ※ボスが反映 -->
<!-- 更新：⚔️⚔️⚔️Codex⚔️⚔️⚔️ 2026-12-05 -->
# AGENTS.md（KOBATO BOOKS 講義アプリ）

このリポジトリで作業するAI（Codex・ChatGPT・Claude）への共通ルールです。作業の前に必ず読んでください。

## まず読むもの

作業の前に、kobato-books/kobato-books-note-rules の COMMON.md を読んで、そのルールに従ってください。
読めなかった場合は、作業を始める前にそのことを報告してください。
COMMON.md とこのファイルの内容が食い違うときは、このファイルを優先してください。

コードを書いた人の名前は、COMMON.md の『コードを書いた人の名前』に従う

## このリポジトリについて

- 公開リポジトリで、GitHub Pages から `lecture.kobatobooks.jp` として公開されている。
- 回ごとにフォルダを分ける（`lecture41/`、詳細ページは `lecture41/detail/`）。
- 訪問カウンターは一番上の `counter.js`。各ページの最後で `<script src="/counter.js" defer></script>` として読み込む。新しい回のページにも必ず入れる。
- 記事へのリンクが押された回数も `counter.js` から送る。記録先のGAS（コピー受付カウンター）はこのリポジトリにない。GAS側の変更が必要なときは、変更内容を書いて報告する。
- note記事のURLは `data/note-links.js` の対応表に1行足す。各ページにURLを直接書かない。
- 共通メニュー（☰）と「このアプリについて」のバージョン・最終更新日は `lecture-navigation.js` で一括管理する。新しい回のページにも読み込む。
- 個人情報は入れない・送らない。
