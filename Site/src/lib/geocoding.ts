// Service de géocodage pour convertir les adresses en coordonnées
// Coordonnées approximatives pour les lieux d'Abbeville

export interface LocationCoordinates {
  nom: string;
  adresse: string;
  lat: number;
  lng: number;
}

// Base de données des coordonnées connues pour Abbeville
const abbevilleCoordinates: Record<string, { lat: number; lng: number }> = {
  // Associations caritatives
  "19 Avenue Aristide Briand": { lat: 50.1089, lng: 1.8312 },
  "24 Place Philéas Lebesgue": { lat: 50.1064, lng: 1.8341 },
  "30 rue du Lillier": { lat: 50.1045, lng: 1.8298 },
  "92 Place Chantal Leblanc": { lat: 50.1076, lng: 1.8367 },
  "Espace 1901, 5 rue aux Pareurs": { lat: 50.1058, lng: 1.8354 },
  "213 Boulevard Voltaire": { lat: 50.1123, lng: 1.8401 },
  "66 Rue du Maréchal Foch": { lat: 50.1067, lng: 1.8332 },
  
  // Services médicaux
  "43 rue de l'Isle": { lat: 50.1034, lng: 1.8289 },
  "3 Rue Jules Lardière Amiens (Locaux du Secours Catholique)": { lat: 49.8942, lng: 2.2957 }, // Amiens
  "1 bis rue Boucher de Perthes": { lat: 50.1061, lng: 1.8348 },
  
  // Transports
  "Gare SNCF d'Abbeville": { lat: 50.1098, lng: 1.8387 },
  
  // Établissements scolaires
  "2 Rue Carpentier": { lat: 50.1071, lng: 1.8345 },
  "51 Rue Victor Hugo": { lat: 50.1052, lng: 1.8371 },
  "34 Rue Robespierre": { lat: 50.1089, lng: 1.8298 },
  "2 Rue Millerand": { lat: 50.1043, lng: 1.8312 },
  "1 Rue Boucher de Perthes": { lat: 50.1061, lng: 1.8348 },
  "42 Rue Carpentier": { lat: 50.1075, lng: 1.8347 },
  
  // Services publics
  "Place Max Lejeune": { lat: 50.1056, lng: 1.8345 },
  "2 Place Eugène Boucher": { lat: 50.1058, lng: 1.8351 },
  "15 Place Clémenceau": { lat: 50.1063, lng: 1.8339 },
  
  // Loisirs et centres sociaux
  "34 Avenue du Rivage": { lat: 50.1123, lng: 1.8201 },
  "12 Rue de la République": { lat: 50.1059, lng: 1.8346 },
  "8 Place Clemenceau": { lat: 50.1063, lng: 1.8339 },
  
  // Sports
  "Avenue François Mitterrand": { lat: 50.1089, lng: 1.8276 },
  "Avenue du Stade": { lat: 50.1134, lng: 1.8298 },
  "Rue de la Tannerie": { lat: 50.1078, lng: 1.8365 }
};

export function geocodeAddress(adresse: string, nom: string): LocationCoordinates {
  // Nettoyer l'adresse pour la recherche
  const cleanAddress = adresse.trim();
  
  // Chercher une correspondance exacte
  if (abbevilleCoordinates[cleanAddress]) {
    return {
      nom,
      adresse,
      ...abbevilleCoordinates[cleanAddress]
    };
  }
  
  // Chercher une correspondance partielle
  const partialMatch = Object.keys(abbevilleCoordinates).find(key => 
    key.toLowerCase().includes(cleanAddress.toLowerCase()) || 
    cleanAddress.toLowerCase().includes(key.toLowerCase())
  );
  
  if (partialMatch) {
    return {
      nom,
      adresse,
      ...abbevilleCoordinates[partialMatch]
    };
  }
  
  // Coordonnées par défaut (centre d'Abbeville) si aucune correspondance
  return {
    nom,
    adresse,
    lat: 50.1056 + (Math.random() - 0.5) * 0.01, // Petite variation aléatoire
    lng: 1.8345 + (Math.random() - 0.5) * 0.01
  };
}

export function geocodeMultipleAddresses(contacts: Array<{nom: string, adresse?: string}>): Array<LocationCoordinates & {id: number}> {
  return contacts
    .filter(contact => contact.adresse)
    .map((contact, index) => ({
      id: index,
      ...geocodeAddress(contact.adresse!, contact.nom)
    }));
}
