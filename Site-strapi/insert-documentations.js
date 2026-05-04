// Script d'insertion automatique des documentations dans Strapi
// À exécuter avec: node insert-documentations.js

const axios = require('axios');
const { migrationData } = require('./migration-documentations.js');

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337';
const API_TOKEN = process.env.STRAPI_API_TOKEN; // Token d'API à générer dans Strapi

async function insertDocumentations() {
  console.log('🚀 Début de l\'insertion des documentations...');
  
  // Vérifier la connexion à Strapi
  try {
    await axios.get(`${STRAPI_URL}/api/documentations`);
    console.log('✅ Connexion à Strapi réussie');
  } catch (error) {
    console.error('❌ Impossible de se connecter à Strapi:', error.message);
    console.log('Assurez-vous que Strapi est démarré sur', STRAPI_URL);
    return;
  }

  const allDocumentations = [
    ...migrationData.general,
    ...migrationData.themes,
    ...migrationData.documents,
    ...migrationData.videos
  ];

  let inserted = 0;
  let errors = 0;

  for (const doc of allDocumentations) {
    try {
      const headers = API_TOKEN 
        ? { 'Authorization': `Bearer ${API_TOKEN}` }
        : {};

      const response = await axios.post(`${STRAPI_URL}/api/documentations`, {
        data: doc
      }, { headers });

      console.log(`✅ Inséré: "${doc.titre}" (${doc.categorie}${doc.theme ? ` - ${doc.theme}` : ''})`);
      inserted++;
    } catch (error) {
      console.error(`❌ Erreur pour "${doc.titre}":`, error.response?.data?.error?.message || error.message);
      errors++;
    }
  }

  console.log(`\n📊 Résumé:`);
  console.log(`   - Documentations insérées: ${inserted}`);
  console.log(`   - Erreurs: ${errors}`);
  console.log(`   - Total: ${allDocumentations.length}`);

  if (errors === 0) {
    console.log('🎉 Toutes les documentations ont été insérées avec succès !');
  } else {
    console.log('⚠️  Certaines erreurs sont survenues. Vérifiez les logs ci-dessus.');
  }
}

// Instructions d'utilisation
if (require.main === module) {
  console.log(`
📋 INSTRUCTIONS D'UTILISATION:

1. Assurez-vous que Strapi est démarré:
   cd Site-strapi && npm run develop

2. (Optionnel) Créez un API Token dans Strapi Admin > Settings > API Tokens
   et définissez la variable d'environnement:
   export STRAPI_API_TOKEN=your_token_here

3. Exécutez ce script:
   node insert-documentations.js

Note: Si aucun token n'est fourni, le script tentera de créer les entrées 
sans authentification (cela marchera seulement si les permissions le permettent).
`);
  
  insertDocumentations().catch(console.error);
}

module.exports = { insertDocumentations };