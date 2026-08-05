CREATE TABLE cards (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(2000),
    list_id VARCHAR(20) NOT NULL CHECK (list_id IN ('TODO', 'IN_PROGRESS', 'DONE')),
    position INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL
);
