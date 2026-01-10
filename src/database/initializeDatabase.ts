import { type SQLiteDatabase } from "expo-sqlite";

export async function initializeDatabase(database: SQLiteDatabase) {
    await database.execAsync(`PRAGMA foreign_keys = ON;`);
    
    return await database.execAsync(`
CREATE TABLE IF NOT EXISTS users (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	email TEXT NOT NULL,
	password TEXT NOT NULL,
	auth_provider TEXT NOT NULL,
	name TEXT NOT NULL,
	photo TEXT NOT NULL,
	isBiometry INTEGER DEFAULT 0 NOT NULL,
	created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);
CREATE TABLE IF NOT EXISTS accounts (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	user_id INTEGER NOT NULL,
	name TEXT NOT NULL,
	type TEXT,
	balance REAL,
FOREIGN KEY(user_id) REFERENCES users(id)
);
CREATE TABLE IF NOT EXISTS categories (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	user_id INTEGER NOT NULL,
	name TEXT NOT NULL,
	icon TEXT,
	type TEXT NOT NULL,
FOREIGN KEY(user_id) REFERENCES users(id)
);
CREATE TABLE IF NOT EXISTS transactions (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	user_id INTEGER NOT NULL,
	account_id INTEGER NOT NULL,
	category_id INTEGER,
    installment_id INTEGER,
	amount REAL NOT NULL,
	date TEXT NOT NULL,
	description TEXT,
	status TEXT,
FOREIGN KEY(user_id) REFERENCES users(id),
FOREIGN KEY(account_id) REFERENCES accounts(id),
FOREIGN KEY(category_id) REFERENCES categories(id),
FOREIGN KEY(installment_id) REFERENCES installments(id)
);
CREATE TABLE IF NOT EXISTS installments (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	current_parcel INTEGER NOT NULL,
	total_parcels INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS recurring (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	user_id INTEGER NOT NULL,
	category_id INTEGER NOT NULL,
	amount REAL NOT NULL,
	frequency REAL NOT NULL,
FOREIGN KEY(user_id) REFERENCES users(id),
FOREIGN KEY(category_id) REFERENCES categories(id)
);
CREATE TABLE IF NOT EXISTS budgets (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	user_id INTEGER NOT NULL,
	category_id INTEGER NOT NULL,
	monthly_limit REAL NOT NULL,
FOREIGN KEY(user_id) REFERENCES users(id),
FOREIGN KEY(category_id) REFERENCES categories(id)
);
CREATE TABLE IF NOT EXISTS investments (
	id INTEGER PRIMARY KEY AUTOINCREMENT UNIQUE,
	user_id INTEGER NOT NULL,
	asset_name TEXT NOT NULL,
	type TEXT NOT NULL,
	current_value REAL NOT NULL,
FOREIGN KEY(user_id) REFERENCES users(id)
);
    `);
}
