import sqlite3 from 'sqlite3'
import { Database, open } from 'sqlite'

export async function getDb(): Promise<Database> {
	const db = await open({
		filename:
			process.env.NODE_ENV === 'production'
				? '/tmp/experiments.db'
				: '../experiments.db',
		driver: sqlite3.Database,
	})
	await initDb(db)
	return db
}

async function initDb(db: Database) {
	await db.exec(`
    CREATE TABLE IF NOT EXISTS experiments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      experiment_id TEXT,
      metric_name TEXT,
      step INTEGER,
      value REAL
    );
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      password TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_experiment_id ON experiments (experiment_id);
    CREATE INDEX IF NOT EXISTS idx_metric_name ON experiments (metric_name);
  `)
}
