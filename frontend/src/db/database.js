
export async function initializeDatabase(db) {
  await db.execAsync(`CREATE TABLE IF NOT EXISTS cycle_data (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          fecha TEXT NOT NULL,
          sintomas TEXT,
          flujo TEXT,
          estado_animo TEXT,
          notas TEXT,
          temperatura REAL,
          sync_status INTEGER DEFAULT 0,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );`);
}