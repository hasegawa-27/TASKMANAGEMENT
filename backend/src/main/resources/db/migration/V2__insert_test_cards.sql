INSERT INTO cards (id, title, description, list_id, position, created_at, updated_at) VALUES
    (gen_random_uuid(), '要件定義書を読む', 'docs配下の要件定義書一式に目を通す', 'DONE', 0, now(), now()),
    (gen_random_uuid(), 'バックエンドの雛形を作る', 'Spring Boot + PostgreSQLの雛形をセットアップする', 'DONE', 1, now(), now()),
    (gen_random_uuid(), 'カード読み取りAPIを実装する', 'GET /api/cards, GET /api/cards/{id} を実装する', 'IN_PROGRESS', 0, now(), now()),
    (gen_random_uuid(), 'カード作成APIを実装する', 'POST /api/cards を実装する', 'TODO', 0, now(), now()),
    (gen_random_uuid(), 'ドラッグ&ドロップを実装する', 'フロントエンド側でdnd-kitを使ったカード移動を実装する', 'TODO', 1, now(), now());
