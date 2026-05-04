// Types pour le contenu Markdown
export interface MarkdownContent {
  slug: string;
  data: any;
  content: string;
  htmlContent?: string;
}

// Helper pour formater les dates (sans dépendances Node.js)
export function formatDate(dateString: string): string {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Types pour les activités
export interface ActiviteReguliere extends MarkdownContent {
  data: {
    nom: string;
    titre?: string;
    actif?: boolean;
    ordre?: number;
    lieu?: string;
    horaires?: Record<string, string>;
    contact?: {
      telephone?: string;
      email?: string;
    };
  };
}

// Types pour les réalisations
export interface Realisation extends MarkdownContent {
  data: {
    titre: string;
    title?: string;
    date?: string;
    theme?: string;
    categorie?: string;
    publie?: boolean;
    photos?: string[];
  };
}

// Types pour les actualités
export interface Actualite extends MarkdownContent {
  data: {
    titre: string;
    title?: string;
    date_publication?: string;
    date_evenement?: string;
    lieu?: string;
    publie?: boolean;
    archive?: boolean;
  };
}
