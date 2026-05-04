const fs = require('fs');

// Fonction de traduction manuel (clés importantes)
const translations = {
  'fr_to_en': {
    // Navigation
    'Accueil': 'Home',
    'Qui sommes-nous': 'About Us',
    'Nos activités': 'Our Activities',
    'Bienvenue': 'Welcome',
    'Nous Contacter': 'Contact Us',
    'Adhésion': 'Membership',
    'Nos partenaires': 'Our Partners',
    'Ressources': 'Resources',
    
    // Common
    'Téléphone': 'Phone',
    'Horaires': 'Hours',
    'Lieu': 'Location',
    'Description': 'Description',
    'Titre': 'Title',
    'Plus d\'informations': 'More information',
    'Nous contacter': 'Contact us',
    'Lire la suite': 'Read more',
    'Télécharger': 'Download',
    'Envoyer': 'Send',
    'Tous': 'All',
    '5, rue aux Pareurs, 80100 Abbeville': '5, rue aux Pareurs, 80100 Abbeville',
    'abbevillesolidaire@hotmail.com': 'abbevillesolidaire@hotmail.com',
    
    // Home page
    'Abbeville Solidaire': 'Abbeville Solidaire',
    '« Personne ne quitte son pays au péril de sa vie sans raisons extrêmement graves »': '"No one leaves their country in peril of their life without extremely serious reasons"',
    'Page d\'accueil Abbeville Solidaire': 'Abbeville Solidaire Home Page',
    'Nos valeurs': 'Our Values',
    'Solidarité': 'Solidarity',
    'Nous ne voulons laisser personne, d\'où qu\'il soit, sur le bord de la route.': 'We do not want to leave anyone, from wherever they come, on the side of the road.',
    'Sensibilité humaine': 'Human Sensitivity',
    'Notre conception de l\'humanité nous rend sensibles à la détresse de nos semblables.': 'Our conception of humanity makes us sensitive to the distress of our fellow human beings.',
    'Respect de la dignité': 'Respect for Dignity',
    'Nous sommes convaincus que tout être humain a droit au respect de sa dignité.': 'We are convinced that every human being has the right to respect for their dignity.',
    'Notre actualité': 'Our News',
    'Chargement des actualités...': 'Loading news...',
    
    // About page
    'Qui sommes-nous ?': 'About Us',
    'Notre origine': 'Our Origin',
    'Abbeville Solidaire est une association qui a pour origine un collectif, créé le 10 novembre 2016, sous l\'impulsion de la Ligue des Droits de l\'Homme (LDH) au moment du démantèlement de la jungle de Calais. L\'Association est née grâce à la volonté de femmes et d\'hommes qui se réclament de philosophies différentes, qui viennent d\'horizons divers, diversité qui constitue une véritable richesse.': 'Abbeville Solidaire is an association that originated from a collective, created on November 10, 2016, under the impetus of the League for Human Rights (LDH) at the time of the dismantling of the Calais jungle. The Association was born thanks to the will of women and men who claim different philosophies, who come from diverse horizons, diversity which is a true wealth.',
    'Ces femmes et ces hommes partagent tous des valeurs humanistes et d\'abord celle de l\'hospitalité.': 'These women and men all share humanistic values and first and foremost that of hospitality.',
    'Notre mission': 'Our Mission',
    'Notre Association s\'est fixée pour objet de venir en aide aux personnes exilées qui fuient la guerre, la persécution et la misère et qui sont très souvent en situation de grande précarité sociale et sanitaire. Abbeville Solidaire œuvre à leur intégration dans la ville et ses environs, et ce en dehors de toute considération partisane ou religieuse.': 'Our Association has set itself the goal of helping exiled people fleeing war, persecution and poverty who are very often in a situation of great social and health precarity. Abbeville Solidaire works for their integration in the city and its surroundings, regardless of any partisan or religious consideration.',
    
    // Activities
    'Permanences': 'Office Hours',
    'Permanences d\'accueil': 'Reception Hours',
    'Nos bénévoles vous accueillent pour vous accompagner dans vos démarches administratives et vous orienter vers les services compétents. Un accompagnement personnalisé et bienveillant dans un cadre convivial.': 'Our volunteers welcome you to help you with your administrative procedures and direct you to the appropriate services. Personalized and caring support in a friendly setting.',
    '1 rue de la République, 80100 Abbeville': '1 rue de la République, 80100 Abbeville',
    '14h00-17h00': '2:00 PM - 5:00 PM',
    '09h00-12h00': '9:00 AM - 12:00 PM',
    'Cours de français': 'French Courses',
    'Apprentissage du français langue étrangère': 'Learning French as a Foreign Language',
    'Apprentissage du français langue étrangère pour débutants et niveaux intermédiaires. Méthode adaptée aux adultes avec une approche pédagogique bienveillante.': 'Learning French as a foreign language for beginners and intermediate levels. Method adapted for adults with a caring pedagogical approach.',
    '09h00-11h00': '9:00 AM - 11:00 AM',
    '10h00-12h00': '10:00 AM - 12:00 PM',
    'Ateliers cuisine interculturelle': 'Intercultural Cooking Workshops',
    'Partage de recettes et culture culinaire du monde': 'Sharing recipes and culinary culture from around the world',
    
    // Contact
    'Nous contacter': 'Contact Us',
    'Votre nom': 'Your Name',
    'Votre email': 'Your Email',
    'Sujet': 'Subject',
    'Votre message': 'Your Message',
    'Votre message a été envoyé!': 'Your message has been sent!',
    'Une erreur est survenue. Veuillez réessayer.': 'An error occurred. Please try again.',
    
    // Membership
    'Adhérer à l\'association': 'Join the Association',
    'Pourquoi adhérer ?': 'Why Join?',
    'Télécharger le formulaire d\'adhésion': 'Download Membership Form',
    
    // Partners
    'Nos partenaires': 'Our Partners',
    'Institutionnels': 'Institutional',
    'Associatifs': 'Non-profit',
    
    // Resources
    'Documentation': 'Documentation',
    'Informations générales': 'General Information',
    'Par thèmes': 'By Themes',
    'Documents écrits': 'Written Documents',
    'Vidéos': 'Videos',
    
    // Livrets content
    'Numéros d\'urgence': 'Emergency Numbers',
    'Mise à l\'abri d\'urgence': 'Emergency Shelter',
    'SAMU': 'SAMU',
    'Pompiers': 'Fire Department',
    'Police': 'Police',
    'Enfance en danger': 'Child Protection',
    'Violence Femmes': 'Violence Against Women',
    'Urgence SMS': 'Emergency SMS',
    'Achats, dons et associations caritatives': 'Shopping, Donations and Charities',
    'Aides et soins médicaux gratuits': 'Free Medical Care',
    'Services publics': 'Public Services',
    'Établissements scolaires': 'Educational Institutions',
    'Transports': 'Transportation',
    'Loisirs - Centres sociaux': 'Recreation - Social Centers',
    'Sports - 35+ clubs': 'Sports - 35+ Clubs',
  }
};

// Charger fr.json
const frJson = JSON.parse(fs.readFileSync('Site/src/i18n/locales/fr.json', 'utf8'));

// Fonction de traduction récursive
const translateObject = (obj, trans) => {
  const result = {};
  
  for (const [key, value] of Object.entries(obj)) {
    if (value === null || value === undefined) {
      result[key] = value;
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      result[key] = translateObject(value, trans);
    } else if (Array.isArray(value)) {
      result[key] = value.map(item => {
        if (typeof item === 'object') return translateObject(item, trans);
        if (typeof item === 'string') return trans[item] || item;
        return item;
      });
    } else if (typeof value === 'string') {
      // Chercher une traduction exacte, sinon garder la valeur
      result[key] = trans[value] || value;
    } else {
      result[key] = value;
    }
  }
  
  return result;
};

// Créer en.json traduit
const enJson = {
  lang: "en",
  langName: "English",
  langNativeName: "English",
  dir: "ltr",
  dateFormat: "MM/DD/YYYY",
  timeFormat: "HH:mm",
  source: "Professional Booklet + Complete Site Content - English Translation 2026"
};

// Conserver les métadonnées et traduire le reste
Object.assign(enJson, translateObject(
  Object.keys(frJson).reduce((acc, key) => {
    if (!['lang', 'langName', 'langNativeName', 'dir', 'dateFormat', 'timeFormat', 'source'].includes(key)) {
      acc[key] = frJson[key];
    }
    return acc;
  }, {}),
  translations.fr_to_en
));

// Écrire en.json
const enJsonStr = JSON.stringify(enJson, null, 2);
fs.writeFileSync('Site/src/i18n/locales/en.json', enJsonStr, 'utf8');

console.log('✅ en.json traduit en anglais');
console.log('✓ Sections: ' + Object.keys(enJson).filter(k => !['lang','langName','langNativeName','dir','dateFormat','timeFormat','source'].includes(k)).length);
console.log('✓ Taille: ' + fs.statSync('Site/src/i18n/locales/en.json').size + ' bytes');
