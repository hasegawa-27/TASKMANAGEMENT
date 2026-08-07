# 技術スタック（開発者向け・参考情報）

ここから先は開発者向けの技術情報です。読み飛ばしていただいて構いません。

## フロントエンド

| 領域 | 採用技術 | バージョン |
|------|----------|-----------|
| フレームワーク | React + TypeScript（Next.js は使用しない） | React 19.2.8 / TypeScript 6.0.3 |
| ビルドツール | Vite（+ @vitejs/plugin-react） | Vite 8.2.0 / @vitejs/plugin-react 6.0.5 |
| APIとの通信／サーバー状態管理 | TanStack Query + axios | @tanstack/react-query 5.101.4 / axios 1.19.0 |
| スタイリング | Tailwind CSS（+ @tailwindcss/vite） | 4.3.3 |
| ドラッグ＆ドロップ | dnd-kit（未導入・今後追加予定） | ― |
| テスト | Vitest + React Testing Library（未導入・今後追加予定） | ― |
| Lint | oxlint | 1.77.0 |

## バックエンド

| 領域 | 採用技術 | バージョン |
|------|----------|-----------|
| 言語／フレームワーク | Java + Spring Boot | Java 21 / Spring Boot 4.0.7 |
| ビルドツール | Maven | 3.9.16（Maven Wrapper経由） |
| データアクセス | Spring Data JPA（Hibernate） | Spring Data JPA 4.0.6 / Hibernate ORM 7.2.19.Final |
| マイグレーション | Flyway | 11.14.1 |
| バリデーション | Spring Validation（Jakarta Bean Validation） | jakarta.validation-api 3.1.1 |
| APIドキュメント | springdoc-openapi（Swagger UI） | 3.0.2 |
| テスト | JUnit 5 + Mockito + Testcontainers（PostgreSQLとの結合テスト） | JUnit Jupiter 6.0.3 / Mockito 5.20.0 / Testcontainers 2.0.5 |

## データベース／インフラ

| 領域 | 採用技術 | バージョン |
|------|----------|-----------|
| データベース | PostgreSQL | 16（Dockerイメージ `postgres:16`） |
| （開発用） | H2 Database（デフォルトプロファイルのインメモリDB） | 2.4.240 |
| ローカル開発環境 | Docker Compose（PostgreSQLコンテナ） | ― |
| データ保存範囲 | サーバー側DBに保存（複数端末からの利用が可能な構成） | ― |

## 補足

- これまでの想定（ブラウザのlocalStorageのみに保存し、バックエンドを持たない構成）から、サーバー・DBを持つ構成に変更しています。これに伴い [要件定義書](00-requirements.md) の「データはどこに残るか」および [ER図](04-er-diagram.md) の「今後の拡張について」の記述も実態と合わなくなっているため、必要であれば別途更新します。
- スタイリング（Tailwind CSS）とドラッグ＆ドロップ（dnd-kit）は「今回作るものに合わせて選定」した内容です。要件が変わった場合は見直してください。ドラッグ＆ドロップ機能自体がまだ実装されていないため、dnd-kitはまだ`package.json`に追加されていません。
- Lintは当初ESLint + Prettierを想定していましたが、実際にはoxlint（Rust製の高速Linter。フォーマッタは別途導入していません）を採用しています。
- テスト（Vitest + React Testing Library）も未導入です。フロントエンドのテストコードを書き始めるタイミングで追加してください。
- バージョンは2026-08-07時点の`frontend/package-lock.json`・`backend`のMaven依存関係解決結果に基づく実測値です。`package.json`の`^`指定により、将来`npm install`を実行すると値が変わる可能性があります。
