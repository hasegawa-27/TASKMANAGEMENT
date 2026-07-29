# TASKMANAGEMENT

## バックエンド (backend/)

Spring Boot + Maven の雛形です。

### とりあえず動かす（DB準備不要）

デフォルトはH2インメモリDBなので、追加のセットアップなしでそのまま起動できます。

```bash
cd backend
./mvnw spring-boot:run
```

- 起動確認: http://localhost:8080/swagger-ui.html (springdoc-openapi)

### PostgreSQLで動かす（本番構成に近い形で確認したい場合）

[06-tech-stack.md](docs/06-tech-stack.md) の想定構成（PostgreSQL + Flyway）で動かす場合は、`postgres` プロファイルを使います。

```bash
docker compose up -d   # PostgreSQLコンテナを起動（Docker Desktopが必要）
cd backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=postgres
```

- 接続情報は `backend/src/main/resources/application-postgres.properties` と `docker-compose.yml` で一致させています（db名/ユーザー/パスワードとも `taskmanagement`）。
- テスト実行には Testcontainers 用に Docker が必要です: `./mvnw test`
