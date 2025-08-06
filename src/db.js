import pg from 'pg';

export const pool = new pg.Pool({
    user : "postgres",
    host : "localhost",
    password: "Riwi2025**",
    port: 5432,
    database: "CRUD_db"
})