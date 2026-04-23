import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const dbPath = fileURLToPath(new URL('./app.db', import.meta.url));
const db = new DatabaseSync(dbPath);

db.exec('PRAGMA foreign_keys = ON');

db.exec(`
    CREATE TABLE IF NOT EXISTS users(
            id INTEGER PRIMARY KEY AUTOINCREMENT ,
            username TEXT UNIQUE,
            password TEXT
        )`);

db.exec(`
        CREATE TABLE IF NOT EXISTS todos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        title TEXT,
        task TEXT,
        completed BOOLEAN DEFAULT 0,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )`)

const todoColumns = db.prepare('PRAGMA table_info(todos)').all();
const hasLegacyTaskColumn = todoColumns.some((column) => column.name === 'Task');

if (hasLegacyTaskColumn) {
    db.exec('ALTER TABLE todos RENAME COLUMN Task TO task');
}

export default db;
