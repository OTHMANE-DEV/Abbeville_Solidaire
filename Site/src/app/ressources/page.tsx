'use client';

import { useTranslation } from '@/lib/i18n-context';

import { useState, useEffect } from 'react';
import { FileText, Download, ExternalLink, Play, BookOpen, ChevronDown, Loader } from 'lucide-react';
import Layout from '@/components/Layout';
import './ressources.css';

// Types pour les ressources depuis Strapi v5 (structure plate)
interface Documentation {
  id: number;
  documentId: string;
  titre: string;
  description: string;
  url?: string;
  url_video?: string;
  fichier?: any; // Fichier uploadé dans Strapi
  categorie: 'general' | 'themes' | 'document' | 'video';
  theme?: string;
  ordre: number;
  actif: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Configuration des thèmes avec leurs labels lisibles
const THEME_LABELS = {
  'ada': "l'ADA",
  'cada': 'Les CADA',
  'ceseda': 'CESEDA Code de l\'entrée et du séjour des étrangers et du droit d\'asile',
  'cra': 'Les CRA',
  'demande_asile': 'Demande d\'asile',
  'sante': 'Santé',
  'titre_sejour': 'Titres de séjour dans la Somme',
  'regul_travail': 'Régularisation par le travail',
  'mineurs': 'Mineurs étrangers isolés',
  'angleterre': 'Départs vers l\'Angleterre',
  'expulsions': 'Observatoire des expulsions'
};

export default function RessourcesPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('general');
  const [selectedTheme, setSelectedTheme] = useState('ada'); 
  const [documentations, setDocumentations] = useState<Documentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tabs = [
    { id: 'general', name: (t.resources as any).tab_general },
    { id: 'themes', name: (t.resources as any).tab_themes },
    { id: 'document', name: (t.resources as any).tab_document },
    { id: 'video', name: (t.resources as any).tab_video }
  ];

  // Récupération des données depuis Strapi
  useEffect(() => {
    const fetchDocumentations = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/strapi-proxy/documentations?populate=fichier`);
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        // Filtrer côté client les documents actifs et trier
        const activeDocumentations = (data.data || [])
          .filter((doc: Documentation) => doc.actif)
          .sort((a: Documentation, b: Documentation) => {
            // Tri par ordre puis par titre
            if (a.ordre !== b.ordre) return a.ordre - b.ordre;
            return a.titre.localeCompare(b.titre);
          });
        setDocumentations(activeDocumentations);
      } catch (err) {
        console.error('Erreur lors de la récupération des documentations:', err);
        setError('error');
      } finally {
        setLoading(false);
      }
    };

    fetchDocumentations();
  }, []);

  // Filtrer les ressources selon la catégorie active
  const getFilteredDocumentations = () => {
    if (activeTab === 'themes') {
      return documentations.filter(doc => 
        doc.categorie === 'themes' && 
        doc.theme === selectedTheme
      );
    }
    return documentations.filter(doc => doc.categorie === activeTab);
  };

  // Obtenir la liste des thèmes disponibles (qui ont des ressources)
  const getAvailableThemes = () => {
    const themesWithResources = documentations
      .filter(doc => doc.categorie === 'themes' && doc.theme)
      .map(doc => doc.theme!)
      .filter((theme, index, array) => array.indexOf(theme) === index) // Dédoublonner
      .sort();

    return themesWithResources;
  };

  // S'assurer que le thème sélectionné existe dans les données
  useEffect(() => {
    const availableThemes = getAvailableThemes();
    if (availableThemes.length > 0 && !availableThemes.includes(selectedTheme)) {
      setSelectedTheme(availableThemes[0]);
    }
  }, [documentations, selectedTheme]);

  const filteredDocumentations = getFilteredDocumentations();
  const availableThemes = getAvailableThemes();

  if (loading) {
    return (
      <Layout>
        <div className="documentation-container">
          <div className="flex items-center justify-center py-20">
            <Loader className="animate-spin mr-2" size={24} />
            <span>{(t.resources as any).loading}</span>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="documentation-container">
          <div className="text-center py-20">
            <p className="text-red-600 text-xl mb-4">{(t.resources as any).error_loading}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              {(t.resources as any).retry}
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="documentation-container">
        {/* En-tête */}
        <div className="documentation-header">
          <div className="documentation-icon">
            <BookOpen size={48} />
          </div>
          <h1 className="documentation-title">{t.nav.resources}</h1>
          <p className="documentation-subtitle">
            {t.resources.subtitle}
          </p>
        </div>

        {/* Onglets principaux */}
        <div className="documentation-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`documentation-tab ${activeTab === tab.id ? 'active' : ''}`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Contenu des onglets */}
        <div className="documentation-content">
          {/* Onglet Informations par thèmes - Sélecteur compact */}
          {activeTab === 'themes' && (
            <div className="themes-selector-container">
              <div className="theme-selector-header">
                <h2 className="mb-4 text-2xl font-bold text-gray-800">{t.resources.select_theme}</h2>
                {availableThemes.length > 0 ? (
                  <select
                    value={selectedTheme}
                    onChange={(e) => setSelectedTheme(e.target.value)}
                    className="theme-selector w-full max-w-md p-3 bg-white border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-gray-800 font-medium"
                  >
                    {availableThemes.map(theme => (
                      <option key={theme} value={theme}>
                        {THEME_LABELS[theme as keyof typeof THEME_LABELS] || theme}
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-gray-600">{t.resources.no_themes}</p>
                )}
              </div>
              
              {availableThemes.length > 0 && (
                <div className="theme-resources-content mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDocumentations.map(doc => (
                      <DocumentationCard key={doc.id} documentation={doc} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Autres onglets - Affichage normal */}
          {activeTab !== 'themes' && (
            <>
              {filteredDocumentations.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xl text-gray-600">
                    {t.resources.no_resources}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDocumentations.map(doc => (
                    <DocumentationCard key={doc.id} documentation={doc} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Section d'aide */}
        <div className="mt-16 bg-blue-50 rounded-lg p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">{t.resources.need_help}</h3>
          <p className="text-gray-600 text-center mb-6">
            {(t.resources as any).help.description}
          </p>
          <div className="text-center">
            <a
              href="/contact"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              {t.common.contact_us}
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function DocumentationCard({ documentation }: { documentation: Documentation }) {
  const { t } = useTranslation();

  const getIconForDocumentation = () => {
    if (documentation.url_video) return <Play size={20} className="text-red-500" />;
    if (documentation.fichier) return <FileText size={20} className="text-blue-500" />;
    return <ExternalLink size={20} className="text-green-500" />;
  };

  const getActionUrl = () => {
    if (documentation.url) return documentation.url;
    if (documentation.fichier && documentation.fichier.url) {
      const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
      return `${strapiUrl}${documentation.fichier.url}`;
    }
    if (documentation.url_video) return documentation.url_video;
    return null;
  };

  const handleAction = () => {
    const url = getActionUrl();
    if (url) {
      window.open(url, '_blank');
    }
  };

  const actionUrl = getActionUrl();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            {getIconForDocumentation()}
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-gray-800 mb-2">{documentation.titre}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{documentation.description}</p>
        
        <button
          onClick={handleAction}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center ${
            actionUrl 
              ? 'bg-blue-600 text-white hover:bg-blue-700' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={!actionUrl}
        >
          {documentation.fichier ? (
            <>
              <Download size={16} className="mr-2" />
              {(t.resources as any).view}
            </>
          ) : (
            <>
              <ExternalLink size={16} className="mr-2" />
              {(t.resources as any).consult}
            </>
          )}
        </button>
      </div>
    </div>
  );
}