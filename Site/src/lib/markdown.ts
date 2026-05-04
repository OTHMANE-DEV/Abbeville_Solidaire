import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { MarkdownContent, formatDate } from './types';

const contentDirectory = path.join(process.cwd(), 'contenu');

// Fonction générique pour lire tous les fichiers d'un dossier
export async function getContentFromDirectory(dirName: string): Promise<MarkdownContent[]> {
  const fullPath = path.join(contentDirectory, dirName);
  
  if (!fs.existsSync(fullPath)) {
    return [];
  }

  const fileNames = fs.readdirSync(fullPath);
  const allContent = await Promise.all(
    fileNames
      .filter(fileName => fileName.endsWith('.md'))
      .map(async (fileName) => {
        const slug = fileName.replace(/\.md$/, '');
        const fullFilePath = path.join(fullPath, fileName);
        const fileContents = fs.readFileSync(fullFilePath, 'utf8');
        const matterResult = matter(fileContents);
        
        // Convertir le Markdown en HTML
        const processedContent = await remark()
          .use(gfm)
          .use(html)
          .process(matterResult.content);
        const htmlContent = processedContent.toString();

        return {
          slug,
          data: matterResult.data,
          content: matterResult.content,
          htmlContent,
        };
      })
  );

  return allContent;
}

// Fonction pour lire un fichier spécifique
export async function getContentFromFile(dirName: string, slug: string): Promise<MarkdownContent | null> {
  try {
    const fullPath = path.join(contentDirectory, dirName, `${slug}.md`);
    
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    
    // Convertir le Markdown en HTML
    const processedContent = await remark()
      .use(gfm)
      .use(html)
      .process(matterResult.content);
    const htmlContent = processedContent.toString();

    return {
      slug,
      data: matterResult.data,
      content: matterResult.content,
      htmlContent,
    };
  } catch (error) {
    console.error(`Erreur lors de la lecture du fichier ${dirName}/${slug}:`, error);
    return null;
  }
}

// Fonctions spécialisées pour chaque type de contenu
export async function getValeurs(): Promise<MarkdownContent[]> {
  const valeurs = await getContentFromDirectory('valeurs');
  return valeurs
    .filter(valeur => valeur.data.publie !== false)
    .sort((a, b) => (a.data.ordre || 0) - (b.data.ordre || 0));
}

export async function getActualites(): Promise<MarkdownContent[]> {
  const actualites = await getContentFromDirectory('actualites');
  return actualites
    .filter(actu => actu.data.publie !== false && actu.data.archive !== true)
    .sort((a, b) => new Date(b.data.date_publication).getTime() - new Date(a.data.date_publication).getTime());
}

export async function getDerniereActualite(): Promise<MarkdownContent | null> {
  const actualites = await getActualites();
  return actualites[0] || null;
}

export async function getActivitesRegulieres(): Promise<MarkdownContent[]> {
  console.log('getActivitesRegulieres: Lecture du dossier activites-regulieres...');
  const activites = await getContentFromDirectory('activites-regulieres');
  console.log('getActivitesRegulieres: Activités trouvées:', activites.map(a => a.slug));
  const filtered = activites
    .filter(activite => activite.data.actif !== false && activite.slug !== 'README')
    .sort((a, b) => (a.data.ordre || 0) - (b.data.ordre || 0));
  console.log('getActivitesRegulieres: Activités filtrées:', filtered.map(a => a.slug));
  return filtered;
}

export async function getBenevoles(): Promise<MarkdownContent[]> {
  const benevoles = await getContentFromDirectory('benevoles');
  return benevoles
    .filter(benevole => benevole.data.affichage_public !== false)
    .sort((a, b) => (a.data.ordre || 0) - (b.data.ordre || 0));
}

export async function getPartenaires(): Promise<MarkdownContent[]> {
  const partenaires = await getContentFromDirectory('partenaires');
  return partenaires
    .filter(partenaire => partenaire.data.actif !== false)
    .sort((a, b) => (a.data.ordre || 0) - (b.data.ordre || 0));
}

export async function getRessources(categorie?: string): Promise<MarkdownContent[]> {
  const ressources = await getContentFromDirectory('ressources');
  let filtered = ressources.filter(ressource => ressource.data.publie !== false);
  
  if (categorie) {
    filtered = filtered.filter(ressource => ressource.data.categorie === categorie);
  }
  
  return filtered.sort((a, b) => (a.data.ordre || 0) - (b.data.ordre || 0));
}

// Helper pour vérifier si un fichier existe
export function contentExists(dirName: string, slug: string): boolean {
  const fullPath = path.join(contentDirectory, dirName, `${slug}.md`);
  return fs.existsSync(fullPath);
}

// Ré-exporter les types et utilitaires
export type { MarkdownContent } from './types';
export { formatDate } from './types';
