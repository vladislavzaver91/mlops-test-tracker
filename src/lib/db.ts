import sqlite3 from 'sqlite3'
import { open } from 'sqlite'

export async function getDb() {
	return open({
		filename: '../experiments.db',
		driver: sqlite3.Database,
	})
}

export async function initDb() {
	const db = await getDb()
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
	await db.close()
}
