// Script de migration pour importer les ressources existantes vers Strapi
// À exécuter dans le terminal Strapi ou via un script Node.js

export const migrationData = {
  // 1. INFORMATIONS GENERALISTES
  general: [
    {
      titre: 'Gisti',
      description: 'Site d\'information et d\'analyse sur les droits des étrangers et l\'immigration.',
      url: 'https://www.gisti.org/spip.php?page=sommaire',
      categorie: 'general',
      ordre: 1,
      actif: true
    },
    {
      titre: 'Infomigrants',
      description: 'Actualités et informations pour les migrants et réfugiés.',
      url: 'https://www.infomigrants.net/fr/',
      categorie: 'general',
      ordre: 2,
      actif: true
    },
    {
      titre: 'Cimade',
      description: 'Association de solidarité active avec les migrants, réfugiés et demandeurs d\'asile.',
      url: 'https://www.lacimade.org/',
      categorie: 'general',
      ordre: 3,
      actif: true
    },
    {
      titre: 'PSM',
      description: 'Plateforme de soutien aux migrants.',
      url: 'https://psmigrants.org/qui-sommes-nous/',
      categorie: 'general',
      ordre: 4,
      actif: true
    }
  ],

  // 2. INFORMATIONS PAR THEMES
  themes: [
    // ADA
    {
      titre: "L'ADA",
      description: 'Allocation pour demandeur d\'asile - Service public',
      url: 'https://www.service-public.fr/particuliers/vosdroits/F33314',
      categorie: 'themes',
      theme: 'ada',
      ordre: 1,
      actif: true
    },
    // CADA
    {
      titre: 'Les CADA',
      description: 'Centres d\'accueil pour demandeurs d\'asile en France',
      url: 'https://fr.wikipedia.org/wiki/Centre_d%27accueil_de_demandeurs_d%27asile_en_France',
      categorie: 'themes',
      theme: 'cada',
      ordre: 1,
      actif: true
    },
    // CESEDA
    {
      titre: 'CESEDA',
      description: 'Code de l\'entrée et du séjour des étrangers et du droit d\'asile',
      url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070158/',
      categorie: 'themes',
      theme: 'ceseda',
      ordre: 1,
      actif: true
    },
    // CRA
    {
      titre: 'Les CRA',
      description: 'Centres de rétention administrative',
      url: 'https://www.histoire-immigration.fr/politique-et-immigration/qu-est-ce-qu-un-centre-de-retention-administrative',
      categorie: 'themes',
      theme: 'cra',
      ordre: 1,
      actif: true
    },
    // Demande d'asile
    {
      titre: 'OFPRA: rapports d\'activité',
      description: 'Rapports d\'activité de l\'OFPRA',
      url: 'https://www.ofpra.gouv.fr/publications/les-rapports-dactivite',
      categorie: 'themes',
      theme: 'demande_asile',
      ordre: 1,
      actif: true
    },
    {
      titre: 'CNDA: rapport d\'activité',
      description: 'Rapports d\'activité de la CNDA',
      url: 'https://www.cnda.fr/publications/rapports-d-activite',
      categorie: 'themes',
      theme: 'demande_asile',
      ordre: 2,
      actif: true
    },
    {
      titre: 'Les pays d\'origine - rapports de mission de l\'OFPRA',
      description: 'Publications sur les pays d\'origine par l\'OFPRA',
      url: 'https://www.ofpra.gouv.fr/publications/publications-pays',
      categorie: 'themes',
      theme: 'demande_asile',
      ordre: 3,
      actif: true
    },
    // Santé
    {
      titre: 'Demande AME',
      description: 'Aide médicale d\'État - démarches et informations',
      url: 'https://www.ameli.fr/assure/droits-demarches/situations-particulieres/situation-irreguliere-ame',
      categorie: 'themes',
      theme: 'sante',
      ordre: 1,
      actif: true
    },
    // Titres de séjour
    {
      titre: 'Titres de séjour dans la Somme',
      description: 'Informations sur les titres de séjour à la préfecture de la Somme',
      url: 'https://www.titredesejour.fr/prefecture-de-la-somme-amiens/',
      categorie: 'themes',
      theme: 'titre_sejour',
      ordre: 1,
      actif: true
    },
    {
      titre: 'Demande de régularisation, accès exceptionnel au séjour dans la Somme, prise de rdv',
      description: 'Prise de rendez-vous et démarches de régularisation',
      url: 'https://www.somme.gouv.fr/layout/set/print/booking/create/3148',
      categorie: 'themes',
      theme: 'titre_sejour',
      ordre: 2,
      actif: true
    },
    // Régularisation par le travail
    {
      titre: 'Régularisation par le travail',
      description: 'Guide des démarches pour la régularisation par le travail',
      url: 'https://www.somme.gouv.fr/Demarches/Guide-des-demarches-Professionnels#!/Particuliers/page/F16053',
      categorie: 'themes',
      theme: 'regul_travail',
      ordre: 1,
      actif: true
    },
    // Mineurs
    {
      titre: 'Mineurs étrangers isolés',
      description: 'Démarches pour mineurs étrangers isolés',
      url: 'https://www.france-terre-asile.org/demarche-migrants/mineurs-isoles-etrangers-col-280',
      categorie: 'themes',
      theme: 'mineurs',
      ordre: 1,
      actif: true
    },
    // Angleterre
    {
      titre: 'Utopia 56',
      description: 'Association présente à Calais, Dunkerque et sur toute la zone Nord',
      url: 'https://utopia56.org/',
      categorie: 'themes',
      theme: 'angleterre',
      ordre: 1,
      actif: true
    },
    {
      titre: 'Prévisions vents et vagues',
      description: 'Prévisions météo pour la Manche',
      url: 'https://fr.windfinder.com/#3/49.5042/9.5421/spot',
      categorie: 'themes',
      theme: 'angleterre',
      ordre: 2,
      actif: true
    },
    {
      titre: 'Arrivées en Angleterre, jour après jour',
      description: 'Statistiques des arrivées en Angleterre par la Manche',
      url: 'https://www.gov.uk/government/publications/migrants-detected-crossing-the-english-channel-in-small-boats/migrants-detected-crossing-the-english-channel-in-small-boats-last-7-days',
      categorie: 'themes',
      theme: 'angleterre',
      ordre: 3,
      actif: true
    },
    // Expulsions
    {
      titre: 'Observatoire des expulsions',
      description: 'Suivi des expulsions en France',
      url: 'https://www.observatoiredesexpulsions.org/fr/login',
      categorie: 'themes',
      theme: 'expulsions',
      ordre: 1,
      actif: true
    }
  ],

  // 3. DOCUMENTS ECRITS DE REFERENCE
  documents: [
    {
      titre: 'Guide du réfugié: en français, anglais, arabe, russe',
      description: 'Guide du réfugié multilingue.',
      url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070158/',
      categorie: 'document',
      ordre: 1,
      actif: true
    },
    {
      titre: 'Politique migratoire et droit des étrangers',
      description: 'Analyse et documentation sur la politique migratoire.',
      categorie: 'document',
      ordre: 2,
      actif: true
    },
    {
      titre: '"Nous sommes avant tout des enfants": stop aux idées reçues sur les enfants et les personnes migrantes',
      description: 'Stop aux idées reçues sur les enfants et les personnes migrantes.',
      url: 'https://www.solidarite-laique.org/wp-content/uploads/2018/01/Livret-Migrants-A5.pdf',
      categorie: 'document',
      ordre: 3,
      actif: true
    },
    {
      titre: 'Décret janvier 2025 contrôle de l\'immigration',
      description: 'Décret officiel sur le contrôle de l\'immigration.',
      url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051020622',
      categorie: 'document',
      ordre: 4,
      actif: true
    }
  ],

  // 4. VIDEOS (exemples pour commencer)
  videos: [
    // Vous pouvez ajouter des ressources vidéo ici
    // {
    //   titre: 'Exemple vidéo',
    //   description: 'Description de la vidéo',
    //   url_video: 'https://www.youtube.com/watch?v=example',
    //   categorie: 'video',
    //   ordre: 1,
    //   actif: true
    // }
  ]
};

// Instructions pour importer ces données dans Strapi:
/*
1. Démarrer Strapi: npm run develop
2. Aller dans l'admin panel (http://localhost:1337/admin)
3. Créer un compte admin si nécessaire
4. Aller dans Content-Types Builder et vérifier que "Documentation" est bien créé
5. Aller dans Content Manager > Collection Types > Documentation
6. Créer manuellement chaque entrée en utilisant les données ci-dessus
7. Ou utiliser l'import/export plugin de Strapi si installé

Alternative: Utiliser l'API REST de Strapi pour créer les entrées via script
*/