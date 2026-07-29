# 技術スタック（開発者向け・参考情報）

ここから先は開発者向けの技術情報です。読み飛ばしていただいて構いません。

## フロントエンド

| 領域 | 採用技術 |
|------|----------|
| フレームワーク | React + TypeScript（Next.js は使用しない） |
| ビルドツール | Vite |
| APIとの通信／サーバー状態管理 | TanStack Query + axios |
| スタイリング | Tailwind CSS |
| ドラッグ＆ドロップ | dnd-kit |
| テスト | Vitest + React Testing Library |
| Lint／フォーマット | ESLint + Prettier |

## バックエンド

| 領域 | 採用技術 |
|------|----------|
| 言語／フレームワーク | Java + Spring Boot |
| ビルドツール | Maven |
| データアクセス | Spring Data JPA（Hibernate） |
| マイグレーション | Flyway |
| バリデーション | Spring Validation |
| APIドキュメント | springdoc-openapi（Swagger UI） |
| テスト | JUnit 5 + Mockito + Testcontainers（PostgreSQLとの結合テスト） |

## データベース／インフラ

| 領域 | 採用技術 |
|------|----------|
| データベース | PostgreSQL |
| ローカル開発環境 | Docker Compose（PostgreSQLコンテナ） |
| データ保存範囲 | サーバー側DBに保存（複数端末からの利用が可能な構成） |

## 補足

- これまでの想定（ブラウザのlocalStorageのみに保存し、バックエンドを持たない構成）から、サーバー・DBを持つ構成に変更しています。これに伴い [要件定義書](00-requirements.md) の「データはどこに残るか」および [ER図](04-er-diagram.md) の「今後の拡張について」の記述も実態と合わなくなっているため、必要であれば別途更新します。
- スタイリング（Tailwind CSS）とドラッグ＆ドロップ（dnd-kit）は「今回作るものに合わせて選定」した内容です。要件が変わった場合は見直してください。
