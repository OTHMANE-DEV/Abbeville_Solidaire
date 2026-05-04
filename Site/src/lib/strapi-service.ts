// Service pour communiquer avec l'instance Strapi externe
export const STRAPI_CONFIG = {
  API_URL: process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337',
  API_TOKEN: process.env.NEXT_PUBLIC_STRAPI_API_TOKEN,
}

// Détecter si on est dans le navigateur pour utiliser le proxy Next.js
// Cela permet de fonctionner aussi bien en local que via ngrok
const isBrowser = typeof window !== 'undefined'
const PROXY_API_BASE = '/api/strapi-proxy'
const PROXY_IMAGES_BASE = '/api/strapi-images'

// Types pour les images Strapi
interface StrapiImage {
  id: number;
  attributes: {
    name: string;
    alternativeText?: string;
    caption?: string;
    width: number;
    height: number;
    formats?: {
      thumbnail?: { url: string; };
      small?: { url: string; };
      medium?: { url: string; };
      large?: { url: string; };
    };
    url: string;
  };
}

interface StrapiMediaData {
  data: StrapiImage | StrapiImage[] | null;
}

interface StrapiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Interface pour la collection Actualité de votre Strapi v5 (structure plate)
export interface ActualiteItem {
  id: number;
  documentId: string;
  Titre: string;
  Description: string | null;
  Photos: any[] | null;  // Array d'objets image ou null
  Date: string;
  Categorie: 'A venir' | 'Journée Festive' | 'Sortie' | 'Atelier' | 'Action Militante';
  accueil: boolean | null;
  // Translated fields — populated automatically by Strapi lifecycle hook
  Titre_en?: string | null;
  Titre_es?: string | null;
  Titre_ar?: string | null;
  Titre_pt?: string | null;
  Titre_ti?: string | null;
  Titre_ps?: string | null;
  Description_en?: string | null;
  Description_es?: string | null;
  Description_ar?: string | null;
  Description_pt?: string | null;
  Description_ti?: string | null;
  Description_ps?: string | null;
  translations_done?: boolean | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

/**
 * Returns the localized Titre and Description for an ActualiteItem.
 * Falls back to French if the translation is not yet available.
 */
export function getLocalizedActualite(
  item: ActualiteItem,
  locale: string
): { titre: string; description: string } {
  if (locale === 'fr') {
    return { titre: item.Titre, description: item.Description || '' };
  }
  const titre = (item as any)[`Titre_${locale}`] || item.Titre;
  const description = (item as any)[`Description_${locale}`] || item.Description || '';
  return { titre, description };
}

// Interface pour la collection Alerte de votre Strapi v5 (structure plate)
export interface AlerteItem {
  id: number;
  Message: string;
  categorie: 'cours' | 'permanence';
  publishedAt?: string;
  // Translated fields
  Message_en?: string | null;
  Message_es?: string | null;
  Message_ar?: string | null;
  Message_pt?: string | null;
  Message_ti?: string | null;
  Message_ps?: string | null;
}

/**
 * Returns the localized message for an AlerteItem.
 * Falls back to French if translation is not available.
 */
export function getLocalizedAlerte(item: AlerteItem, locale: string): string {
  if (locale === 'fr') return item.Message;
  const translated = (item as any)[`Message_${locale}`];
  return translated || item.Message;
}

// Interface pour la collection Documentation de votre Strapi v5 (structure plate)
export interface DocumentationItem {
  id: number;
  documentId: string;
  titre: string;
  description?: string;
  categorie: 'Formation' | 'Droit' | 'Guide Pratique' | 'Ressource';
  theme: 'Français' | 'Démarches Administratives' | 'Logement' | 'Santé' | 'Emploi' | 'Education' | 'Droits des étrangers' | 'Solidarité' | 'Autre';
  url?: string;
  fichier?: any; // Fichier uploadé dans Strapi
  ordre?: number;
  actif: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Service simple pour communiquer avec votre instance Strapi externe
class StrapiService {
  private baseURL: string
  private token?: string

  constructor() {
    this.baseURL = STRAPI_CONFIG.API_URL
    this.token = STRAPI_CONFIG.API_TOKEN
  }

  private async request(endpoint: string) {
    // Dans le navigateur : utiliser le proxy Next.js (fonctionne en local ET via ngrok)
    // Côté serveur : appeler Strapi directement
    const url = isBrowser
      ? `${PROXY_API_BASE}/${endpoint}`
      : `${this.baseURL}/api/${endpoint}`

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    }

    // Le token n'est pas exposé côté navigateur via le proxy
    if (!isBrowser && this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(8000), cache: 'no-store' })
      
      if (!response.ok) {
        const errorText = await response.text();
        console.warn(`Strapi API error: ${response.status} - ${errorText}`)
        return { data: [], meta: { pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } } }
      }

      return response.json()
    } catch (error) {
      console.warn(`Strapi non disponible:`, error instanceof Error ? error.message : error)
      return { data: [], meta: { pagination: { page: 1, pageSize: 25, pageCount: 0, total: 0 } } }
    }
  }

  // Récupérer toutes les actualités
  async getActualites(): Promise<StrapiResponse<ActualiteItem>> {
    return await this.request(`actualites?populate=*&sort=Date:desc&_=${Date.now()}`)
  }

  // Récupérer les actualités par catégorie
  async getActualitesByCategorie(categorie: string): Promise<StrapiResponse<ActualiteItem>> {
    return await this.request(`actualites?populate=*&filters[Categorie][$eq]=${categorie}&sort=Date:desc&_=${Date.now()}`)
  }

  // Récupérer les actualités pour la page d'accueil
  async getActualitesAccueil(): Promise<StrapiResponse<ActualiteItem>> {
    return await this.request(`actualites?populate=*&filters[accueil][$eq]=true&sort=Date:desc&_=${Date.now()}`)
  }

  // Récupérer les alertes par catégorie
  async getAlertesByCategorie(categorie: 'cours' | 'permanence'): Promise<AlerteItem[]> {
    const response = await this.request(`alertes?filters[categorie][$eq]=${categorie}&sort=publishedAt:desc`);
    // Strapi v5: response.data is an array of alertes
    return (response.data || []) as AlerteItem[];
  }

  // Récupérer toutes les documentations actives
  async getDocumentations(): Promise<StrapiResponse<DocumentationItem>> {
    return await this.request('documentations?populate=*&filters[actif][$eq]=true&sort=ordre:asc')
  }

  // Récupérer les documentations par thème
  async getDocumentationsByTheme(theme: string): Promise<StrapiResponse<DocumentationItem>> {
    return await this.request(`documentations?populate=*&filters[theme][$eq]=${theme}&filters[actif][$eq]=true&sort=ordre:asc`)
  }

  // Utilitaire pour construire les URLs d'images
  getImageUrl(image: any): string | null {
    if (!image || !image.url) return null;
    // Dans le navigateur, utiliser le proxy images pour que ça marche via ngrok
    if (isBrowser) {
      // image.url est de la forme /uploads/xxx.jpg
      const uploadsPath = image.url.replace(/^\/uploads\//, '').replace(/^\//, '')
      return `${PROXY_IMAGES_BASE}/${uploadsPath}`
    }
    return this.baseURL + image.url;
  }

  // Utilitaire pour traiter les données d'images multiples (Strapi v5)
  getImageUrls(photos: any[] | null): string[] {
    if (!photos || !Array.isArray(photos)) return [];
    
    return photos
      .map(photo => this.getImageUrl(photo))
      .filter(Boolean) as string[];
  }
}

export const strapiService = new StrapiService()
