import * as SQLite from 'expo-sqlite';

const DATABASE_NAME = 'photos.db';

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync(DATABASE_NAME);
  }

  return databasePromise;
}

export async function initDatabase(): Promise<void> {
  try {
    const database = await getDatabase();

    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS photos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        image_uri TEXT NOT NULL,
        latitude REAL,
        longitude REAL,
        created_at TEXT NOT NULL
      );
    `);
  } catch (error) {
    console.error('Erro ao inicializar SQLite:', error);
    throw new Error('Falha ao criar a tabela de fotos.');
  }
}
