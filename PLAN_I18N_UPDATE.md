/**
 * PLAN COMPLET pour mettre à jour TOUS les fichiers React avec i18n
 * 
 * STATUS: Fichiers à mettre à jour
 */

// ✅ DÉJÀ FAIT
// - src/app/page.tsx (HOME) - Remplacé Hero + Values

// ⏳ À FAIRE

const FILES_TODO = [
  {
    file: 'src/app/qui-sommes-nous/page.tsx',
    replacements: {
      '"Qui sommes-nous"': "{t('nav.about')}",
      '"Notre histoire"': "{t('about.history')}",
      '"Notre mission"': "{t('about.mission')}",
      '"Nos valeurs"': "{t('home.values.section_title')}",
    }
  },
  {
    file: 'src/app/activites/ActivitesWithStrapi.tsx',
    replacements: {
      '"Cours de français"': "{t('activities.french_courses.title')}",
      '"Permanences"': "{t('activities.permanences.title')}",
      '"Ateliers cuisine"': "{t('activities.cooking.title')}",
    }
  },
  {
    file: 'src/app/bienvenue/page.tsx',
    replacements: {
      '"Bienvenue à Abbeville"': "{t('welcome.title')}",
      '"Guide pratique"': "{t('welcome.subtitle')}",
    }
  },
  {
    file: 'src/app/contact/page.tsx',
    replacements: {
      '"Nous Contacter"': "{t('contact.title')}",
      '"Adresse"': "{t('common.location')}",
      '"Email"': "{t('common.email')}",
      '"Téléphone"': "{t('common.phone')}",
    }
  },
  {
    file: 'src/app/adhesion/page.tsx',
    replacements: {
      '"Adhésion"': "{t('nav.membership')}",
      '"Pourquoi adhérer"': "{t('membership.why')}",
    }
  },
  {
    file: 'src/app/partenaires/page.tsx',
    replacements: {
      '"Nos partenaires"': "{t('nav.partners')}",
      '"Partenaires institutionnels"': "{t('partners.institutional')}",
      '"Partenaires associatifs"': "{t('partners.associative')}",
    }
  },
  {
    file: 'src/app/ressources/page.tsx',
    replacements: {
      '"Ressources"': "{t('nav.resources')}",
      '"Documentation"': "{t('resources.title')}",
    }
  }
];

console.log('📋 PLAN DE MISE À JOUR:');
console.log('✅ 1 fichier complété: page.tsx');
console.log('⏳ 7 fichiers À FAIRE:');
FILES_TODO.forEach(f => console.log(`   - ${f.file}`));
console.log('\n⚡ STRATÉGIE RAPIDE:');
console.log('1. Ajouter useTranslation() à chaque fichier');
console.log('2. Remplacer les textes hardcodés par clés i18n');
console.log('3. Tester avec npm run dev');
console.log('4. Vérifier le changement de langue FR→EN');
