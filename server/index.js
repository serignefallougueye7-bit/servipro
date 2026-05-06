// ============================================================
// SERVIPRO - API REST SERVER (Node.js + Express + SQLite)
// ============================================================

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const { getDb, initializeDatabase, createTriggers } = require('./database');

const app = express();
const PORT = process.env.PORT || 4000;

// ============================================================
// MIDDLEWARES
// ============================================================

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// ============================================================
// INIT DATABASE
// ============================================================

const db = initializeDatabase();
createTriggers();

// ============================================================
// HELPER: Paginated response
// ============================================================

function paginatedResponse(data, page, limit, total) {
  return {
    success: true,
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  };
}

// ============================================================
// API ROUTES
// ============================================================

// --- HEALTH CHECK ---
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'online',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: 'connected',
    version: '1.0.0',
  });
});

// --- CATEGORIES ---
app.get('/api/categories', (req, res) => {
  try {
    const categories = [
      { id: 'electricien', name: 'Électricien', icon: '⚡', description: 'Installation, réparation et maintenance électrique', color: 'from-yellow-400 to-amber-500' },
      { id: 'plombier', name: 'Plombier', icon: '🔧', description: 'Plomberie, chauffage et sanitaire', color: 'from-blue-400 to-cyan-500' },
      { id: 'designer', name: 'Designer', icon: '🎨', description: "Design d'intérieur et graphique", color: 'from-purple-400 to-pink-500' },
      { id: 'peintre', name: 'Peintre', icon: '🖌️', description: 'Peinture intérieure et extérieure', color: 'from-red-400 to-rose-500' },
      { id: 'menuisier', name: 'Menuisier', icon: '🪚', description: 'Menuiserie bois et aluminium', color: 'from-amber-600 to-yellow-700' },
      { id: 'jardinier', name: 'Jardinier', icon: '🌿', description: 'Aménagement paysager et entretien', color: 'from-green-400 to-emerald-500' },
      { id: 'macon', name: 'Maçon', icon: '🧱', description: 'Construction et rénovation', color: 'from-orange-400 to-amber-600' },
      { id: 'climatiseur', name: 'Climatisation', icon: '❄️', description: 'Installation et maintenance climatisation', color: 'from-sky-400 to-blue-500' },
    ];

    // Count providers per category
    const counts = db.prepare('SELECT category, COUNT(*) as count FROM providers GROUP BY category').all();
    const countMap = {};
    counts.forEach(c => { countMap[c.category] = c.count; });

    const result = categories.map(cat => ({ ...cat, count: countMap[cat.id] || 0 }));

    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// --- PROVIDERS ---

// GET /api/providers - Liste paginée avec filtres
app.get('/api/providers', (req, res) => {
  try {
    const { page = 1, limit = 12, category, city, search, verified, featured, sort = 'rating', order = 'DESC' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let where = [];
    let params = [];

    if (category) { where.push('category = ?'); params.push(category); }
    if (city) { where.push('city = ?'); params.push(city); }
    if (verified === 'true') { where.push('is_verified = 1'); }
    if (featured === 'true') { where.push('is_featured = 1'); }
    if (search) {
      const s = `%${search}%`;
      where.push('(name LIKE ? OR description LIKE ? OR city LIKE ? OR services LIKE ? OR category LIKE ?)');
      params.push(s, s, s, s, s);
    }

    const whereClause = where.length > 0 ? 'WHERE ' + where.join(' AND ') : '';

    const sortField = ['rating', 'review_count', 'experience', 'name', 'created_at'].includes(sort) ? sort : 'rating';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    // Count total
    const countResult = db.prepare(`SELECT COUNT(*) as total FROM providers ${whereClause}`).get(...params);
    const total = countResult.total;

    // Get providers
    const providers = db.prepare(`
      SELECT * FROM providers ${whereClause}
      ORDER BY ${sortField} ${sortOrder}
      LIMIT ? OFFSET ?
    `).all(...params, parseInt(limit), offset);

    // Parse services JSON
    const result = providers.map(p => ({ ...p, services: JSON.parse(p.services) }));

    res.json(paginatedResponse(result, parseInt(page), parseInt(limit), total));
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/providers/featured - Prestataires en vedette
app.get('/api/providers/featured', (req, res) => {
  try {
    const providers = db.prepare(`
      SELECT * FROM providers WHERE is_featured = 1 ORDER BY rating DESC LIMIT 6
    `).all();
    const result = providers.map(p => ({ ...p, services: JSON.parse(p.services) }));
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/providers/stats - Statistiques globales
app.get('/api/providers/stats', (req, res) => {
  try {
    const totalProviders = db.prepare('SELECT COUNT(*) as count FROM providers').get().count;
    const verifiedCount = db.prepare('SELECT COUNT(*) as count FROM providers WHERE is_verified = 1').get().count;
    const avgRating = db.prepare('SELECT AVG(rating) as avg FROM providers').get().avg || 0;
    const totalReviews = db.prepare('SELECT COUNT(*) as count FROM reviews').get().count;

    const byCategory = db.prepare(`
      SELECT category, COUNT(*) as count FROM providers GROUP BY category ORDER BY count DESC
    `).all();

    const byCity = db.prepare(`
      SELECT city, COUNT(*) as count FROM providers GROUP BY city ORDER BY count DESC
    `).all();

    res.json({
      success: true,
      data: {
        totalProviders,
        verifiedCount,
        avgRating: Math.round(avgRating * 10) / 10,
        totalReviews,
        byCategory,
        byCity,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/providers/:id - Détail d'un prestataire
app.get('/api/providers/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const provider = db.prepare('SELECT * FROM providers WHERE id = ?').get(id);

    if (!provider) {
      return res.status(404).json({ success: false, message: 'Prestataire non trouvé' });
    }

    const result = { ...provider, services: JSON.parse(provider.services) };
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/providers - Créer un prestataire
app.post('/api/providers', (req, res) => {
  try {
    const {
      name, category, subcategory, description, phone, whatsapp,
      email, address, city, price_range, availability, experience,
      image_url, services,
    } = req.body;

    // Validation
    if (!name || !category || !description || !phone || !whatsapp || !city) {
      return res.status(400).json({
        success: false,
        message: 'Champs requis manquants : name, category, description, phone, whatsapp, city',
      });
    }

    const uuid = require('crypto').randomUUID();
    const servicesJSON = Array.isArray(services) ? JSON.stringify(services) : '[]';

    const result = db.prepare(`
      INSERT INTO providers (uuid, name, category, subcategory, description, phone, whatsapp, email, address, city, price_range, availability, experience, image_url, services)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      uuid, name, category, subcategory || '', description,
      phone, whatsapp, email || '', address || '', city,
      price_range || '', availability || '', parseInt(experience) || 1,
      image_url || '', servicesJSON
    );

    const newProvider = db.prepare('SELECT * FROM providers WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: 'Prestataire créé avec succès',
      data: { ...newProvider, services: JSON.parse(newProvider.services) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/providers/:id - Mettre à jour un prestataire
app.put('/api/providers/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = db.prepare('SELECT * FROM providers WHERE id = ?').get(id);

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Prestataire non trouvé' });
    }

    const updates = [];
    const params = [];

    const fields = ['name', 'category', 'subcategory', 'description', 'phone', 'whatsapp', 'email', 'address', 'city', 'price_range', 'availability', 'experience', 'image_url'];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        updates.push(`${field} = ?`);
        params.push(field === 'experience' ? parseInt(req.body[field]) : req.body[field]);
      }
    }
    if (req.body.services) {
      updates.push('services = ?');
      params.push(Array.isArray(req.body.services) ? JSON.stringify(req.body.services) : req.body.services);
    }
    if (req.body.is_verified !== undefined) {
      updates.push('is_verified = ?');
      params.push(req.body.is_verified ? 1 : 0);
    }
    if (req.body.is_featured !== undefined) {
      updates.push('is_featured = ?');
      params.push(req.body.is_featured ? 1 : 0);
    }

    if (updates.length === 0) {
      return res.status(400).json({ success: false, message: 'Aucune donnée à mettre à jour' });
    }

    updates.push('updated_at = datetime("now")');
    params.push(id);

    db.prepare(`UPDATE providers SET ${updates.join(', ')} WHERE id = ?`).run(...params);

    const updated = db.prepare('SELECT * FROM providers WHERE id = ?').get(id);
    res.json({
      success: true,
      message: 'Prestataire mis à jour',
      data: { ...updated, services: JSON.parse(updated.services) },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/providers/:id - Supprimer un prestataire
app.delete('/api/providers/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = db.prepare('SELECT * FROM providers WHERE id = ?').get(id);

    if (!existing) {
      return res.status(404).json({ success: false, message: 'Prestataire non trouvé' });
    }

    db.prepare('DELETE FROM reviews WHERE provider_id = ?').run(id);
    db.prepare('DELETE FROM providers WHERE id = ?').run(id);

    res.json({ success: true, message: 'Prestataire supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// --- REVIEWS ---

// GET /api/reviews - Tous les avis (avec filtres)
app.get('/api/reviews', (req, res) => {
  try {
    const { provider_id, page = 1, limit = 20 } = req.query;

    let query = 'SELECT * FROM reviews';
    let params = [];

    if (provider_id) {
      query += ' WHERE provider_id = ?';
      params.push(parseInt(provider_id));
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

    const reviews = db.prepare(query).all(...params);

    const totalQuery = provider_id
      ? 'SELECT COUNT(*) as total FROM reviews WHERE provider_id = ?'
      : 'SELECT COUNT(*) as total FROM reviews';
    const total = db.prepare(totalQuery).get(...(provider_id ? [parseInt(provider_id)] : [])).total;

    res.json(paginatedResponse(reviews, parseInt(page), parseInt(limit), total));
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/reviews - Créer un avis
app.post('/api/reviews', (req, res) => {
  try {
    const { provider_id, author_name, rating, comment } = req.body;

    if (!provider_id || !author_name || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Champs requis manquants : provider_id, author_name, rating, comment',
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'La note doit être entre 1 et 5' });
    }

    const provider = db.prepare('SELECT * FROM providers WHERE id = ?').get(parseInt(provider_id));
    if (!provider) {
      return res.status(404).json({ success: false, message: 'Prestataire non trouvé' });
    }

    const uuid = require('crypto').randomUUID();

    const result = db.prepare(`
      INSERT INTO reviews (uuid, provider_id, author_name, rating, comment)
      VALUES (?, ?, ?, ?, ?)
    `).run(uuid, parseInt(provider_id), author_name, parseInt(rating), comment);

    const newReview = db.prepare('SELECT * FROM reviews WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: 'Avis ajouté avec succès',
      data: newReview,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/reviews/stats/:provider_id - Stats des avis d'un prestataire
app.get('/api/reviews/stats/:provider_id', (req, res) => {
  try {
    const providerId = parseInt(req.params.provider_id);

    const stats = db.prepare(`
      SELECT
        COUNT(*) as total,
        AVG(rating) as average,
        COUNT(CASE WHEN rating = 5 THEN 1 END) as five_star,
        COUNT(CASE WHEN rating = 4 THEN 1 END) as four_star,
        COUNT(CASE WHEN rating = 3 THEN 1 END) as three_star,
        COUNT(CASE WHEN rating = 2 THEN 1 END) as two_star,
        COUNT(CASE WHEN rating = 1 THEN 1 END) as one_star
      FROM reviews WHERE provider_id = ?
    `).get(providerId);

    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// --- SERVICE REQUESTS ---

// GET /api/requests - Toutes les demandes
app.get('/api/requests', (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    let query = `
      SELECT r.*, p.name as provider_name, p.phone as provider_phone, p.whatsapp as provider_whatsapp
      FROM service_requests r
      JOIN providers p ON r.provider_id = p.id
    `;
    let params = [];

    if (status) {
      query += ' WHERE r.status = ?';
      params.push(status);
    }

    query += ' ORDER BY r.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), (parseInt(page) - 1) * parseInt(limit));

    const requests = db.prepare(query).all(...params);
    res.json(paginatedResponse(requests, parseInt(page), parseInt(limit), requests.length));
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/requests - Créer une demande de service
app.post('/api/requests', (req, res) => {
  try {
    const { client_name, client_phone, client_email, provider_id, category, description, address } = req.body;

    if (!client_name || !client_phone || !provider_id || !description) {
      return res.status(400).json({
        success: false,
        message: 'Champs requis manquants : client_name, client_phone, provider_id, description',
      });
    }

    const provider = db.prepare('SELECT * FROM providers WHERE id = ?').get(parseInt(provider_id));
    if (!provider) {
      return res.status(404).json({ success: false, message: 'Prestataire non trouvé' });
    }

    const uuid = require('crypto').randomUUID();

    const result = db.prepare(`
      INSERT INTO service_requests (uuid, client_name, client_phone, client_email, provider_id, category, description, address)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(uuid, client_name, client_phone, client_email || '', parseInt(provider_id), category || '', description, address || '');

    const newRequest = db.prepare('SELECT * FROM service_requests WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: 'Demande créée avec succès',
      data: newRequest,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PATCH /api/requests/:id - Mettre à jour le statut
app.patch('/api/requests/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;

    if (!status || !['pending', 'accepted', 'completed', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Statut invalide. Valeurs acceptées: pending, accepted, completed, cancelled',
      });
    }

    const existing = db.prepare('SELECT * FROM service_requests WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Demande non trouvée' });
    }

    db.prepare('UPDATE service_requests SET status = ?, updated_at = datetime("now") WHERE id = ?').run(status, id);

    const updated = db.prepare('SELECT * FROM service_requests WHERE id = ?').get(id);
    res.json({ success: true, message: 'Statut mis à jour', data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ============================================================
// 404 & ERROR HANDLING
// ============================================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route non trouvée: ${req.method} ${req.originalUrl}`,
    docs: 'Voir la documentation API à GET /api/health',
  });
});

app.use((err, req, res, next) => {
  console.error('❌ Erreur serveur:', err);
  res.status(500).json({
    success: false,
    message: 'Erreur interne du serveur',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// ============================================================
// DÉMARRAGE DU SERVEUR
// ============================================================

app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════════╗');
  console.log('║         🚀 SERVIPRO API SERVER              ║');
  console.log('╠══════════════════════════════════════════════╣');
  console.log(`║  📡 Port: ${PORT}                              ║`);
  console.log(`║  🌍 URL: http://localhost:${PORT}              ║`);
  console.log(`║  📖 API: http://localhost:${PORT}/api/health   ║`);
  console.log(`║  🏪 Providers: http://localhost:${PORT}/api/providers`);
  console.log('╚══════════════════════════════════════════════╝');
  console.log('');
});
