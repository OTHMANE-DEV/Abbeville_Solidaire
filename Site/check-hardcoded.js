const fs = require('fs');
const path = require('path');

// Mapping des textes français hardcodés vers clés i18n
const hardcodedTexts = {
  // Contact page
  'Nous Contacter': "t('contact.title')",
  'Formulaire de contact': "t('contact.form_title')",
  'Veuillez remplir tous les champs': "t('contact.fill_all_fields')",
  'Votre prénom': "t('contact.firstname')",
  'Votre nom': "t('contact.lastname')",
  'Votre email': "t('contact.email')",
  'Votre message': "t('contact.message')",
  'Envoyer le message': "t('contact.send_btn')",
  
  // Common
  'Téléphone': "t('common.phone')",
  'Email': "t('common.email')",
  'Adresse': "t('common.address')",
  'Horaires d\'ouverture': "t('common.schedule')",
  'Appel': "t('common.call')",
  'Nous écrire': "t('common.email')",
  
  // About page
  'Qui sommes-nous': "t('nav.about')",
  'Qui sommes-nous ?': "t('about.page_title')",
  'Notre histoire': "t('about.history')",
  'Notre mission': "t('about.mission')",
  'Nos valeurs': "t('home.values.section_title')",
  
  // Activities
  'Nos activités': "t('nav.activities')",
  'Permanences d\'accueil': "t('activities.permanences.title')",
  'Cours de français': "t('activities.french_courses.title')",
  'Ateliers cuisines': "t('activities.cooking.title')",
  'Ateliers cuisines interculturelle': "t('activities.cooking.title')",
};

// Fichiers à scanner
const filePath = 'Site/src/app';
const files = fs.readdirSync(filePath, { recursive: true })
  .filter(f => f.endsWith('.tsx') && !f.includes('ActivitesWithStrapi'));

console.log('📝 FICHIERS À METTRE À JOUR:');
files.forEach((file, i) => {
  console.log(`${i + 1}. ${file}`);
});

console.log('\n📊 TEXTES À REMPLACER:');
Object.entries(hardcodedTexts).forEach(([fr, key]) => {
  console.log(`  "${fr}" → ${key}`);
});

console.log('\n✅ Script de conversion prêt.');
console.log('Exécute: node update-i18n.js');
