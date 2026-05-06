# 🚀 ServiPro API REST - Documentation

## 🔧 Installation du Backend

```bash
cd server
npm install
npm run seed   # Remplir la base de données
npm start      # Lancer le serveur (port 4000)
```

## 📋 Endpoints API

### 🔍 Santé du serveur
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/health` | Vérifier l'état du serveur |

### 📂 Catégories
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/categories` | Lister toutes les catégories avec compteur |

### 👨‍🔧 Prestataires (Providers)
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/providers` | Liste paginée avec filtres |
| `GET` | `/api/providers/featured` | Prestataires en vedette |
| `GET` | `/api/providers/stats` | Statistiques globales |
| `GET` | `/api/providers/:id` | Détail d'un prestataire |
| `POST` | `/api/providers` | Créer un prestataire |
| `PUT` | `/api/providers/:id` | Mettre à jour un prestataire |
| `DELETE` | `/api/providers/:id` | Supprimer un prestataire |

**Query params pour GET /api/providers:**
- `page` (number): Page (défaut: 1)
- `limit` (number): Résultats par page (défaut: 12)
- `category` (string): Filtrer par catégorie
- `city` (string): Filtrer par ville
- `search` (string): Recherche textuelle
- `verified` (boolean): Vérifiés uniquement
- `featured` (boolean): En vedette uniquement
- `sort` (string): rating | review_count | experience | name (défaut: rating)
- `order` (string): ASC | DESC (défaut: DESC)

**Body pour POST /api/providers:**
```json
{
  "name": "Ahmed Benali",
  "category": "electricien",
  "subcategory": "Installation & Réparation",
  "description": "Électricien professionnel...",
  "phone": "+213555123456",
  "whatsapp": "213555123456",
  "email": "ahmed@email.com",
  "address": "12 Rue Exemple",
  "city": "Alger",
  "price_range": "2000 - 8000 DA",
  "availability": "Lun-Sam: 8h-18h",
  "experience": 15,
  "image_url": "https://...",
  "services": ["Service 1", "Service 2"]
}
```

### ⭐ Avis (Reviews)
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/reviews` | Liste des avis |
| `GET` | `/api/reviews?provider_id=X` | Avis d'un prestataire |
| `GET` | `/api/reviews/stats/:provider_id` | Stats des avis |
| `POST` | `/api/reviews` | Créer un avis |

**Body pour POST /api/reviews:**
```json
{
  "provider_id": 1,
  "author_name": "Mohamed K.",
  "rating": 5,
  "comment": "Excellent service !"
}
```

### 📝 Demandes de Service
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| `GET` | `/api/requests` | Liste des demandes |
| `POST` | `/api/requests` | Créer une demande |
| `PATCH` | `/api/requests/:id` | Mettre à jour le statut |

## 📊 Format de Réponse

Toutes les réponses suivent ce format :
```json
{
  "success": true,
  "data": { ... },
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 45,
    "totalPages": 4,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## 🗄️ Base de Données

- **Moteur:** SQLite (better-sqlite3)
- **Fichier:** `server/servipro.db` (créé automatiquement)
- **Tables:** `providers`, `reviews`, `service_requests`, `api_logs`
- **Indexes:** Optimisés pour les recherches fréquentes
- **Triggers:** Mise à jour automatique des notes moyennes

## 🔒 Sécurité

- Validation des données en entrée
- Requêtes paramétrées (pas de SQL injection)
- CORS configuré
- Limite de taille des requêtes (10MB)
