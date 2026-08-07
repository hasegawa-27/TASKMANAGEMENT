# TASKMANAGEMENT

タスク管理アプリ。バックエンド（Spring Boot）とフロントエンド（React + Vite）で構成されています。技術スタックの詳細・バージョンは [docs/06-tech-stack.md](docs/06-tech-stack.md) を参照してください。

## バックエンド (backend/)

Spring Boot + Maven の雛形です。**8080番ポート**で起動します（ポート変更禁止。競合時は占有プロセスを停止してから8080番で起動し直してください）。

### とりあえず動かす（DB準備不要）

デフォルトはH2インメモリDBなので、追加のセットアップなしでそのまま起動できます。

```bash
cd backend
./mvnw spring-boot:run
```

- 起動確認: http://localhost:8080/swagger-ui.html (springdoc-openapi)
- 注意: このプロファイルはFlywayが無効なため、シードデータ（`V2__insert_test_cards.sql`）は投入されません。

### PostgreSQLで動かす（本番構成に近い形で確認したい場合）

[06-tech-stack.md](docs/06-tech-stack.md) の想定構成（PostgreSQL + Flyway）で動かす場合は、`postgres` プロファイルを使います。

```bash
docker compose up -d   # PostgreSQLコンテナを起動（Docker Desktopが必要）
cd backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=postgres
```

- 接続情報は `backend/src/main/resources/application-postgres.properties` と `docker-compose.yml` で一致させています（db名/ユーザー/パスワードとも `taskmanagement`）。
- テスト実行には Testcontainers 用に Docker が必要です: `./mvnw test`

## フロントエンド (frontend/)

React + TypeScript + Vite のSPAです。**5173番ポート**で起動します（ポート変更禁止。競合時は占有プロセスを停止してから5173番で起動し直してください）。バックエンド（8080番）を先に起動しておく必要があります。

```bash
cd frontend
npm install   # 初回のみ
npm run dev
```

- 起動確認: http://localhost:5173
- APIの接続先は `frontend/.env.development` の `VITE_API_BASE_URL`（デフォルト: `http://localhost:8080`）で設定しています。
- 現時点ではカード検索・ボード表示（読み取り）のみ実装済みで、作成・編集・削除・ドラッグ＆ドロップは未実装です。
- Lint: `npm run lint`（oxlint） / Build: `npm run build`

## 開発ルール

Issue駆動のブランチ運用・PRルールは [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。
