// ============================================================
// DATABASE CONFIGURATION - SQLite avec schéma complet
// ============================================================

const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'servipro.db');

let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    db.pragma('busy_timeout = 5000');
    console.log('✅ Database connectée:', DB_PATH);
  }
  return db;
}

// ============================================================
// INITIALISATION DU SCHÉMA DE LA BASE DE DONNÉES
// ============================================================

function initializeDatabase() {
  const database = getDb();

  // --- Table: providers ---
  database.exec(`
    CREATE TABLE IF NOT EXISTS providers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uuid TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('electricien','plombier','designer','peintre','menuisier','jardinier','macon','climatiseur')),
      subcategory TEXT NOT NULL,
      description TEXT NOT NULL,
      phone TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      email TEXT DEFAULT '',
      address TEXT NOT NULL,
      city TEXT NOT NULL,
      rating REAL DEFAULT 0,
      review_count INTEGER DEFAULT 0,
      price_range TEXT DEFAULT '',
      availability TEXT DEFAULT '',
      experience INTEGER DEFAULT 1,
      image_url TEXT DEFAULT '',
      services TEXT NOT NULL DEFAULT '[]',
      is_verified INTEGER DEFAULT 0,
      is_featured INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_providers_category ON providers(category);
    CREATE INDEX IF NOT EXISTS idx_providers_city ON providers(city);
    CREATE INDEX IF NOT EXISTS idx_providers_rating ON providers(rating);
    CREATE INDEX IF NOT EXISTS idx_providers_verified ON providers(is_verified);
    CREATE INDEX IF NOT EXISTS idx_providers_featured ON providers(is_featured);
    CREATE INDEX IF NOT EXISTS idx_providers_uuid ON providers(uuid);
  `);

  // --- Table: reviews ---
  database.exec(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uuid TEXT UNIQUE NOT NULL,
      provider_id INTEGER NOT NULL,
      author_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      comment TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_reviews_provider ON reviews(provider_id);
    CREATE INDEX IF NOT EXISTS idx_reviews_uuid ON reviews(uuid);
  `);

  // --- Table: service_requests ---
  database.exec(`
    CREATE TABLE IF NOT EXISTS service_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      uuid TEXT UNIQUE NOT NULL,
      client_name TEXT NOT NULL,
      client_phone TEXT NOT NULL,
      client_email TEXT DEFAULT '',
      provider_id INTEGER NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      address TEXT NOT NULL,
      status TEXT DEFAULT 'pending' CHECK(status IN ('pending','accepted','completed','cancelled')),
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (provider_id) REFERENCES providers(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_requests_status ON service_requests(status);
    CREATE INDEX IF NOT EXISTS idx_requests_provider ON service_requests(provider_id);
    CREATE INDEX IF NOT EXISTS idx_requests_uuid ON service_requests(uuid);
  `);

  // --- Table: api_logs (pour le monitoring) ---
  database.exec(`
    CREATE TABLE IF NOT EXISTS api_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      method TEXT NOT NULL,
      endpoint TEXT NOT NULL,
      status_code INTEGER NOT NULL,
      response_time_ms REAL NOT NULL,
      ip TEXT DEFAULT '',
      user_agent TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_logs_created ON api_logs(created_at);
  `);

  console.log('✅ Schéma de la base de données initialisé avec succès');
  return database;
}

// ============================================================
// TRIGGER: Mise à jour automatique du rating moyen
// ============================================================

function createTriggers() {
  const database = getDb();

  // Trigger pour recalculer la note moyenne après ajout/modification d'un avis
  try {
    database.exec(`
      DROP TRIGGER IF EXISTS update_provider_rating;
      CREATE TRIGGER update_provider_rating
      AFTER INSERT ON reviews
      BEGIN
        UPDATE providers
        SET
          rating = (SELECT COALESCE(AVG(rating), 0) FROM reviews WHERE provider_id = NEW.provider_id),
          review_count = (SELECT COUNT(*) FROM reviews WHERE provider_id = NEW.provider_id),
          updated_at = datetime('now')
        WHERE id = NEW.provider_id;
      END;
    `);
    console.log('✅ Trigger update_provider_rating créé');
  } catch (e) {
    console.log('⚠️ Trigger déjà existant');
  }
}

module.exports = {
  getDb,
  initializeDatabase,
  createTriggers,
};
