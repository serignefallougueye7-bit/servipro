// ============================================================
// SEED DATA - Données Sénégalaises
// ============================================================

const { getDb, initializeDatabase, createTriggers } = require('./database');

// Génération d'UUID
function genUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

const providers = [
  {
    name: 'Moussa Diop',
    category: 'electricien',
    subcategory: 'Installation & Dépannage',
    description: 'Électricien professionnel avec plus de 15 ans d\'expérience à Dakar. Spécialisé dans les installations résidentielles et commerciales. Disponible 7j/7 pour les urgences.',
    phone: '+221771234567',
    whatsapp: '221771234567',
    email: 'moussa.diop@email.sn',
    address: '12 Rue Carnot, Plateau',
    city: 'Dakar',
    rating: 4.8,
    review_count: 127,
    price_range: '15 000 - 50 000 FCFA',
    availability: 'Lun-Dim: 8h-20h',
    experience: 15,
    image_url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=400&fit=crop',
    services: JSON.stringify(['Installation électrique complète', 'Réparation de pannes', 'Mise aux normes', 'Éclairage LED', 'Domotique', 'Groupes électrogènes']),
    is_verified: 1,
    is_featured: 1,
  },
  {
    name: 'Abdoulaye Ndiaye',
    category: 'plombier',
    subcategory: 'Plomberie Générale',
    description: 'Plombier qualifié à Thiès, expert en installation et dépannage. Intervention rapide pour les urgences. Travail soigné et garanti.',
    phone: '+221772345678',
    whatsapp: '221772345678',
    email: 'abdoulaye.ndiaye@email.sn',
    address: '45 Avenue Lamine Guèye',
    city: 'Thiès',
    rating: 4.6,
    review_count: 89,
    price_range: '10 000 - 35 000 FCFA',
    availability: 'Lun-Sam: 7h-19h',
    experience: 12,
    image_url: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=400&fit=crop',
    services: JSON.stringify(['Réparation de fuites', 'Installation sanitaire', 'Débouchage canalisations', 'Chauffe-eau', 'Rénovation salle de bain', 'Forage']),
    is_verified: 1,
    is_featured: 1,
  },
  {
    name: 'Aïssatou Diallo',
    category: 'designer',
    subcategory: 'Design d\'Intérieur',
    description: 'Designer d\'intérieur créative basée à Dakar. Passionnée par la transformation des espaces modernes et africains. Du concept à la réalisation.',
    phone: '+221773456789',
    whatsapp: '221773456789',
    email: 'aissatou.design@email.sn',
    address: '8 Sacré-Cœur 3, Villa 12',
    city: 'Dakar',
    rating: 4.9,
    review_count: 64,
    price_range: '100 000 - 500 000 FCFA',
    availability: 'Lun-Ven: 9h-18h',
    experience: 8,
    image_url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&h=400&fit=crop',
    services: JSON.stringify(['Design d\'intérieur', 'Aménagement d\'espace', 'Conception 3D', 'Choix de couleurs', 'Mobilier sur mesure', 'Décoration africaine']),
    is_verified: 1,
    is_featured: 1,
  },
  {
    name: 'Ibrahima Fall',
    category: 'electricien',
    subcategory: 'Énergie Solaire',
    description: 'Spécialiste en énergie solaire au Sénégal. Installation de panneaux photovoltaïques, batteries et onduleurs. Énergie propre et fiable.',
    phone: '+221774567890',
    whatsapp: '221774567890',
    email: 'ibrahima.solar@email.sn',
    address: 'Route de Rufisque, Km 15',
    city: 'Dakar',
    rating: 4.9,
    review_count: 52,
    price_range: '500 000 - 3 000 000 FCFA',
    availability: 'Lun-Sam: 8h-17h',
    experience: 13,
    image_url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=400&fit=crop',
    services: JSON.stringify(['Panneaux solaires', 'Installation photovoltaïque', 'Batteries solaires', 'Pompage solaire', 'Étude de projet', 'Maintenance']),
    is_verified: 1,
    is_featured: 1,
  },
  {
    name: 'Fatou Sow',
    category: 'designer',
    subcategory: 'Design Graphique & Communication',
    description: 'Designer graphique freelance à Dakar. Création de logos, identité visuelle, supports de communication et réseaux sociaux.',
    phone: '+221775678901',
    whatsapp: '221775678901',
    email: 'fatou.graphic@email.sn',
    address: 'Almadies, Cité Keur Gorgui',
    city: 'Dakar',
    rating: 4.8,
    review_count: 92,
    price_range: '25 000 - 200 000 FCFA',
    availability: 'Lun-Ven: 9h-17h',
    experience: 6,
    image_url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=400&fit=crop',
    services: JSON.stringify(['Logo & Identité visuelle', 'Flyers & Affiches', 'Design Web/UI', 'Packaging', 'Motion Design', 'Gestion réseaux sociaux']),
    is_verified: 1,
    is_featured: 1,
  },
  {
    name: 'Cheikh Mbaye',
    category: 'macon',
    subcategory: 'Construction & Rénovation',
    description: 'Maçon expérimenté pour tous travaux de construction et rénovation au Sénégal. Gros œuvre, finition, carrelage. Plus de 20 ans d\'expérience.',
    phone: '+221776789012',
    whatsapp: '221776789012',
    email: 'cheikh.mbaye@email.sn',
    address: 'Quartier Médina, Rue 10',
    city: 'Dakar',
    rating: 4.5,
    review_count: 78,
    price_range: '20 000 - 150 000 FCFA',
    availability: 'Lun-Sam: 7h-17h',
    experience: 20,
    image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=400&fit=crop',
    services: JSON.stringify(['Construction neuve', 'Rénovation', 'Carrelage', 'Enduit & Façade', 'Terrasse & Toiture', 'Fondations']),
    is_verified: 1,
    is_featured: 0,
  },
  {
    name: 'Ousmane Ba',
    category: 'plombier',
    subcategory: 'Chauffage & Climatisation',
    description: 'Technicien en climatisation et plomberie à Saint-Louis. Installation, entretien et dépannage. Intervention rapide.',
    phone: '+221777890123',
    whatsapp: '221777890123',
    email: 'ousmane.ba@email.sn',
    address: 'Île de Saint-Louis, Rue Blaise Diagne',
    city: 'Saint-Louis',
    rating: 4.3,
    review_count: 38,
    price_range: '15 000 - 60 000 FCFA',
    availability: 'Lun-Dim: 7h-21h',
    experience: 7,
    image_url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=400&fit=crop',
    services: JSON.stringify(['Installation climatisation', 'Réparation chaudière', 'Plomberie générale', 'Chauffage central', 'Entretien annuel', 'Détection de fuites']),
    is_verified: 0,
    is_featured: 0,
  },
  {
    name: 'Khady Touré',
    category: 'peintre',
    subcategory: 'Peinture & Décoration',
    description: 'Peintre décoratrice à Mbour. Peinture intérieure/extérieure, papier peint, effets décoratifs. Finitions soignées et couleurs vibrantes.',
    phone: '+221778901234',
    whatsapp: '221778901234',
    email: 'khady.peinture@email.sn',
    address: 'Saly Portudal, Route de Joal',
    city: 'Mbour',
    rating: 4.7,
    review_count: 73,
    price_range: '8 000 - 30 000 FCFA',
    availability: 'Lun-Sam: 8h-17h',
    experience: 9,
    image_url: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=400&fit=crop',
    services: JSON.stringify(['Peinture intérieure', 'Peinture extérieure', 'Papier peint', 'Effets décoratifs', 'Stuc & Tadelakt', 'Ravalement façade']),
    is_verified: 1,
    is_featured: 0,
  },
  {
    name: 'Mamadou Sylla',
    category: 'menuisier',
    subcategory: 'Menuiserie Bois & Aluminium',
    description: 'Menuisier artisan à Kaolack, créateur de meubles sur mesure. Bois massif, aluminium, PVC. Finitions impeccables.',
    phone: '+221779012345',
    whatsapp: '221779012345',
    email: 'mamadou.menuiserie@email.sn',
    address: 'Quartier Escale, Kaolack',
    city: 'Kaolack',
    rating: 4.4,
    review_count: 56,
    price_range: '30 000 - 200 000 FCFA',
    availability: 'Lun-Sam: 8h-18h',
    experience: 18,
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop',
    services: JSON.stringify(['Meubles sur mesure', 'Portes & Fenêtres', 'Cuisines équipées', 'Placards', 'Parquet & Lambris', 'Escaliers']),
    is_verified: 1,
    is_featured: 0,
  },
  {
    name: 'Mariama Cissé',
    category: 'jardinier',
    subcategory: 'Aménagement Paysager',
    description: 'Jardinière paysagiste à Ziguinchor en Casamance. Création et entretien d\'espaces verts tropicaux, jardins et terrasses végétalisées.',
    phone: '+221770123456',
    whatsapp: '221770123456',
    email: 'mariama.jardin@email.sn',
    address: 'Quartier Tilène, Ziguinchor',
    city: 'Ziguinchor',
    rating: 4.6,
    review_count: 31,
    price_range: '20 000 - 100 000 FCFA',
    availability: 'Lun-Sam: 7h-18h',
    experience: 11,
    image_url: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400&h=400&fit=crop',
    services: JSON.stringify(['Création de jardin', 'Tonte & Entretien', 'Élagage', 'Système d\'arrosage', 'Terrasse végétalisée', 'Jardin tropical']),
    is_verified: 1,
    is_featured: 0,
  },
  {
    name: 'Papa Demba Sarr',
    category: 'climatiseur',
    subcategory: 'Climatisation & Froid',
    description: 'Technicien en climatisation et froid à Dakar. Installation, entretien et dépannage toutes marques (Samsung, LG, Haier, etc.).',
    phone: '+221771112233',
    whatsapp: '221771112233',
    email: 'papa.clim@email.sn',
    address: 'Grand Yoff, Cité FADIA',
    city: 'Dakar',
    rating: 4.7,
    review_count: 47,
    price_range: '15 000 - 50 000 FCFA',
    availability: 'Lun-Sam: 8h-19h',
    experience: 5,
    image_url: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=400&fit=crop',
    services: JSON.stringify(['Installation split', 'Maintenance', 'Recharge gaz', 'Dépannage', 'Ventilation', 'Froid commercial']),
    is_verified: 1,
    is_featured: 0,
  },
  {
    name: 'Aminata Ndour',
    category: 'electricien',
    subcategory: 'Électricité Bâtiment',
    description: 'Électricienne spécialisée dans les installations résidentielles à Touba. Travail propre et rapide, devis gratuit.',
    phone: '+221772223344',
    whatsapp: '221772223344',
    email: 'aminata.elec@email.sn',
    address: 'Quartier Darou Mousty',
    city: 'Touba',
    rating: 4.5,
    review_count: 41,
    price_range: '10 000 - 40 000 FCFA',
    availability: 'Lun-Sam: 8h-18h',
    experience: 10,
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=400&fit=crop',
    services: JSON.stringify(['Installation résidentielle', 'Tableaux électriques', 'Prises & Interrupteurs', 'Éclairage', 'Mise aux normes', 'Dépannage urgent']),
    is_verified: 1,
    is_featured: 0,
  },
];

const reviews = [
  { provider_idx: 0, author_name: 'Fatou D.', rating: 5, comment: 'Moussa a fait un travail incroyable pour l\'installation électrique de ma villa aux Almadies. Très professionnel, je recommande !' },
  { provider_idx: 0, author_name: 'Oumar K.', rating: 5, comment: 'Intervention rapide pour une panne de courant. Merci Moussa, tu es le meilleur électricien de Dakar !' },
  { provider_idx: 0, author_name: 'Mariama B.', rating: 4, comment: 'Bon travail, prix correct. Un peu de retard mais le résultat est là.' },
  { provider_idx: 1, author_name: 'Amadou N.', rating: 5, comment: 'Abdoulaye a résolu notre problème de fuite en moins d\'une heure. Super boulot !' },
  { provider_idx: 1, author_name: 'Awa S.', rating: 4, comment: 'La rénovation de notre salle de bain est magnifique. Merci Abdoulaye !' },
  { provider_idx: 2, author_name: 'Moussa M.', rating: 5, comment: 'Aïssatou a transformé notre salon en un espace moderne et chaleureux. Créativité au top !' },
  { provider_idx: 2, author_name: 'Ndeye Fatou S.', rating: 5, comment: 'Design impeccable, elle comprend parfaitement ce qu\'on veut. Le rendu 3D était bluffant.' },
  { provider_idx: 4, author_name: 'Babacar A.', rating: 5, comment: 'Fatou a créé un logo magnifique pour mon entreprise de transport. Très professionnelle !' },
  { provider_idx: 3, author_name: 'Mouhamed F.', rating: 5, comment: 'Installation solaire impeccable. Ibrahima est un vrai pro. Mon électricité est maintenant gratuite grâce au soleil du Sénégal !' },
  { provider_idx: 5, author_name: 'Mamadou C.', rating: 5, comment: 'Cheikh a construit notre maison de A à Z. Travail sérieux, respect des délais et du budget.' },
  { provider_idx: 7, author_name: 'Pape S.', rating: 5, comment: 'Khady a refait toute la peinture de notre villa à Saly. Résultat magnifique avec des couleurs vives !' },
  { provider_idx: 10, author_name: 'Coumba N.', rating: 5, comment: 'Papa Demba a installé notre climatisation rapidement. Très satisfait du service.' },
];

function seed() {
  console.log('🌱 Démarrage du seeding...');
  console.log('🇸🇳 Données sénégalaises en cours de chargement...');

  const db = initializeDatabase();
  createTriggers();

  // Vider les tables
  db.exec('DELETE FROM reviews');
  db.exec('DELETE FROM service_requests');
  db.exec('DELETE FROM providers');
  db.exec('DELETE FROM sqlite_sequence');
  console.log('🗑️ Tables vidées');

  // Insérer les prestataires
  const insertProvider = db.prepare(`
    INSERT INTO providers (uuid, name, category, subcategory, description, phone, whatsapp, email, address, city, rating, review_count, price_range, availability, experience, image_url, services, is_verified, is_featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertProviderTx = db.transaction((p) => {
    return insertProvider.run(
      genUUID(), p.name, p.category, p.subcategory, p.description,
      p.phone, p.whatsapp, p.email, p.address, p.city,
      p.rating, p.review_count, p.price_range, p.availability,
      p.experience, p.image_url, p.services, p.is_verified, p.is_featured
    );
  });

  const providerIds = [];
  for (const p of providers) {
    const result = insertProviderTx(p);
    providerIds.push(result.lastInsertRowid);
  }
  console.log(`✅ ${providers.length} prestataires sénégalais insérés`);

  // Insérer les avis
  const insertReview = db.prepare(`
    INSERT INTO reviews (uuid, provider_id, author_name, rating, comment)
    VALUES (?, ?, ?, ?, ?)
  `);

  const insertReviewTx = db.transaction((revs) => {
    for (const r of revs) {
      const providerId = providerIds[r.provider_idx];
      insertReview.run(
        genUUID(),
        providerId,
        r.author_name,
        r.rating,
        r.comment
      );
    }
  });

  insertReviewTx(reviews);
  console.log(`✅ ${reviews.length} avis insérés`);

  console.log('');
  console.log('✅ Seeding terminé avec succès !');
  console.log(`🇸🇳 Total: ${providers.length} prestataires, ${reviews.length} avis`);
  console.log('');
}

if (require.main === module) {
  seed();
}

module.exports = { seed, providers, reviews };
