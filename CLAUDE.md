# 開発ルール（必ず守ること）

詳細は[CONTRIBUTING.md](CONTRIBUTING.md)を参照。Claude Codeとして作業する際は以下を必ず守る。

- **mainブランチに直接コミット・pushしない。** GitHub側でも禁止設定済み（管理者含む・PR必須・force push/削除禁止）。
- コードの変更作業を始める前に、対応するGitHub Issueがなければ`gh issue create`で作成する。
- 作業は`種別/issue番号-概要`という名前のブランチを切ってから行う（種別: `feature` / `fix` / `docs` / `chore` / `refactor`）。
- 作業が終わったら`gh pr create`でmainへのPRを作成する。PR本文には`Closes #<issue番号>`を含める。
- ユーザーから明示的に「直接pushしてよい」「Issue/PRは不要」と指示された場合のみ、このルールを一時的に省略してよい。

## サーバー起動時のポートルール（必ず守ること）

- バックエンド（Spring Boot）は**8080番**、フロントエンド（Vite）は**5173番**で起動する。これらはアプリ側の設定（`backend/src/main/resources/application.properties`、`frontend/.env.development`の`VITE_API_BASE_URL`）が前提としているデフォルトポートであり、変更しない。
- サーバー起動時にポート競合（`Address already in use`等）が発生した場合、**別のポートに逃がして起動してはならない**。必ず該当ポートを占有しているプロセスを特定して停止（`lsof -ti:<port> | xargs kill`等）した上で、指定ポート（8080 / 5173）で起動し直すこと。
- 占有プロセスを停止する前に、それが今回自分が起動した古いプロセスかどうか（意図せず他の作業中プロセスを止めていないか）を確認してから停止する。
