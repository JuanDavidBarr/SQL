CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (name, email)
VALUES
    ('John Doe', 'john@gmail.com'),
    ('Jane Doe', 'jane@gmail.com');

INSERT INTO users (name, email)
VALUES
    ('Juanito Alimaña', 'juaniali@gmail.com');