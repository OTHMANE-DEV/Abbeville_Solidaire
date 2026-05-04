'use client';

import { useState } from 'react';
import { FileText, Download, ExternalLink, Play, BookOpen, ChevronDown } from 'lucide-react';
import Layout from '@/components/Layout';
import { useTranslation } from '@/lib/i18n-context';
import './ressources.css';

// Types pour les ressources
interface Ressource {
  id: number;
  titre: string;
  description: string;
  categorie: 'general' | 'themes' | 'document' | 'video';
  url?: string;
  theme_id?: string;
}

export default function RessourcesPage() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('general');
  const [activeThemeDropdown, setActiveThemeDropdown] = useState('');

  const tabs = [
    { id: 'general', name: 'Informations généralistes' },
    { id: 'themes', name: 'Informations par thèmes' },
    { id: 'document', name: 'Documents écrits de référence' },
    { id: 'video', name: 'Documents vidéos' }
  ];

  const themes = [
    { 
      id: 'ada', 
      name: "l'ADA",
      ressources: [
        {
          id: 101,
          titre: "L'ADA",
          description: 'Allocation pour demandeur d\'asile - Service public',
          url: 'https://www.service-public.fr/particuliers/vosdroits/F33314'
        }
      ]
    },
    { 
      id: 'cada', 
      name: 'Les CADA',
      ressources: [
        {
          id: 102,
          titre: 'Les CADA',
          description: 'Centres d\'accueil pour demandeurs d\'asile en France',
          url: 'https://fr.wikipedia.org/wiki/Centre_d%27accueil_de_demandeurs_d%27asile_en_France'
        }
      ]
    },
    { 
      id: 'ceseda', 
      name: 'CESEDA Code de l\'entrée et du séjour des étrangers et du droit d\'asile',
      ressources: [
        {
          id: 103,
          titre: 'CESEDA',
          description: 'Code de l\'entrée et du séjour des étrangers et du droit d\'asile',
          url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070158/'
        }
      ]
    },
    { 
      id: 'cra', 
      name: 'Les CRA',
      ressources: [
        {
          id: 104,
          titre: 'Les CRA',
          description: 'Centres de rétention administrative',
          url: 'https://www.histoire-immigration.fr/politique-et-immigration/qu-est-ce-qu-un-centre-de-retention-administrative'
        }
      ]
    },
    { 
      id: 'demande_asile', 
      name: 'Demande d\'asile',
      ressources: [
        {
          id: 105,
          titre: 'OFPRA: rapports d\'activité',
          description: 'Rapports d\'activité de l\'OFPRA',
          url: 'https://www.ofpra.gouv.fr/publications/les-rapports-dactivite'
        },
        {
          id: 106,
          titre: 'CNDA: rapport d\'activité',
          description: 'Rapports d\'activité de la CNDA',
          url: 'https://www.cnda.fr/publications/rapports-d-activite'
        },
        {
          id: 107,
          titre: 'Les pays d\'origine - rapports de mission de l\'OFPRA',
          description: 'Publications sur les pays d\'origine par l\'OFPRA',
          url: 'https://www.ofpra.gouv.fr/publications/publications-pays'
        }
      ]
    },
    { 
      id: 'sante', 
      name: 'Santé',
      ressources: [
        {
          id: 108,
          titre: 'Demande AME',
          description: 'Aide médicale d\'État - démarches et informations',
          url: 'https://www.ameli.fr/assure/droits-demarches/situations-particulieres/situation-irreguliere-ame'
        }
      ]
    },
    { 
      id: 'titre_sejour', 
      name: 'Titres de séjour dans la Somme',
      ressources: [
        {
          id: 109,
          titre: 'Titres de séjour dans la Somme',
          description: 'Informations sur les titres de séjour à la préfecture de la Somme',
          url: 'https://www.titredesejour.fr/prefecture-de-la-somme-amiens/'
        },
        {
          id: 110,
          titre: 'Demande de régularisation, accès exceptionnel au séjour dans la Somme, prise de rdv',
          description: 'Prise de rendez-vous et démarches de régularisation',
          url: 'https://www.somme.gouv.fr/layout/set/print/booking/create/3148'
        }
      ]
    },
    { 
      id: 'regul_travail', 
      name: 'Régularisation par le travail',
      ressources: [
        {
          id: 111,
          titre: 'Régularisation par le travail',
          description: 'Guide des démarches pour la régularisation par le travail',
          url: 'https://www.somme.gouv.fr/Demarches/Guide-des-demarches-Professionnels#!/Particuliers/page/F16053'
        }
      ]
    },
    { 
      id: 'mineurs', 
      name: 'Mineurs étrangers isolés',
      ressources: [
        {
          id: 112,
          titre: 'Mineurs étrangers isolés',
          description: 'Démarches pour mineurs étrangers isolés',
          url: 'https://www.france-terre-asile.org/demarche-migrants/mineurs-isoles-etrangers-col-280'
        }
      ]
    },
    { 
      id: 'angleterre', 
      name: 'Départs vers l\'Angleterre',
      ressources: [
        {
          id: 113,
          titre: 'Utopia 56',
          description: 'Association présente à Calais, Dunkerque et sur toute la zone Nord',
          url: 'https://utopia56.org/'
        },
        {
          id: 114,
          titre: 'Prévisions vents et vagues',
          description: 'Prévisions météo pour la Manche',
          url: 'https://fr.windfinder.com/#3/49.5042/9.5421/spot'
        },
        {
          id: 115,
          titre: 'Arrivées en Angleterre, jour après jour',
          description: 'Statistiques des arrivées en Angleterre par la Manche',
          url: 'https://www.gov.uk/government/publications/migrants-detected-crossing-the-english-channel-in-small-boats/migrants-detected-crossing-the-english-channel-in-small-boats-last-7-days'
        }
      ]
    },
    { 
      id: 'expulsions', 
      name: 'Observatoire des expulsions',
      ressources: [
        {
          id: 116,
          titre: 'Observatoire des expulsions',
          description: 'Suivi des expulsions en France',
          url: 'https://www.observatoiredesexpulsions.org/fr/login'
        }
      ]
    }
  ];

  const ressources: Ressource[] = [
    // 1. INFORMATIONS GENERALISTES (seulement les 4 spécifiées)
    {
      id: 1,
      titre: 'Gisti',
      description: 'Site d\'information et d\'analyse sur les droits des étrangers et l\'immigration.',
      categorie: 'general',
      url: 'https://www.gisti.org/spip.php?page=sommaire',
    },
    {
      id: 2,
      titre: 'Infomigrants',
      description: 'Actualités et informations pour les migrants et réfugiés.',
      categorie: 'general',
      url: 'https://www.infomigrants.net/fr/',
    },
    {
      id: 3,
      titre: 'Cimade',
      description: 'Association de solidarité active avec les migrants, réfugiés et demandeurs d\'asile.',
      categorie: 'general',
      url: 'https://www.lacimade.org/',
    },
    {
      id: 4,
      titre: 'PSM',
      description: 'Plateforme de soutien aux migrants.',
      categorie: 'general',
      url: 'https://psmigrants.org/qui-sommes-nous/',
    },
    // 3. DOCUMENTS ECRITS DE REFERENCE
    {
      id: 21,
      titre: 'Guide du réfugié: en français, anglais, arabe, russe',
      description: 'Guide du réfugié multilingue.',
      categorie: 'document',
      url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070158/',
    },
    {
      id: 22,
      titre: 'Politique migratoire et droit des étrangers',
      description: 'Analyse et documentation sur la politique migratoire.',
      categorie: 'document',
      url: '',
    },
    {
      id: 23,
      titre: '"Nous sommes avant tout des enfants": stop aux idées reçues sur les enfants et les personnes migrantes',
      description: 'Stop aux idées reçues sur les enfants et les personnes migrantes.',
      categorie: 'document',
      url: 'https://www.solidarite-laique.org/wp-content/uploads/2018/01/Livret-Migrants-A5.pdf',
    },
    {
      id: 24,
      titre: 'Décret janvier 2025 contrôle de l\'immigration',
      description: 'Décret officiel sur le contrôle de l\'immigration.',
      categorie: 'document',
      url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051020622',
    },
  ];

  let filteredRessources: Ressource[] = [];
  if (activeTab === 'general') {
    filteredRessources = ressources.filter(r => r.categorie === 'general');
  } else if (activeTab === 'document') {
    filteredRessources = ressources.filter(r => r.categorie === 'document');
  } else if (activeTab === 'video') {
    filteredRessources = ressources.filter(r => r.categorie === 'video');
  }

  const toggleThemeDropdown = (themeId: string) => {
    setActiveThemeDropdown(activeThemeDropdown === themeId ? '' : themeId);
  };

  return (
    <Layout>
      <div className="documentation-container">
        {/* En-tête */}
        <div className="documentation-header">
          <div className="documentation-icon">
            <BookOpen size={48} />
          </div>
          <h1 className="documentation-title">Documentation et Sites</h1>
          <p className="documentation-subtitle">
            Guides pratiques, documents administratifs et informations utiles pour les bénévoles 
            et les personnes accompagnées par Abbeville Solidaire.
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
          {/* Onglet Informations par thèmes - Menu déroulant */}
          {activeTab === 'themes' && (
            <div className="themes-dropdown-container">
              <h2 className="mb-6 text-2xl font-bold text-gray-800">Sélectionnez un thème:</h2>
              {themes.map(theme => (
                <div key={theme.id} className="theme-dropdown-item mb-4">
                  <button
                    onClick={() => toggleThemeDropdown(theme.id)}
                    className="theme-dropdown-button w-full flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-800">{theme.name}</span>
                    <ChevronDown 
                      size={20} 
                      className={`transform transition-transform ${
                        activeThemeDropdown === theme.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {activeThemeDropdown === theme.id && (
                    <div className="theme-dropdown-content mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {theme.ressources.map(ressource => (
                          <RessourceCard key={ressource.id} ressource={ressource} />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Autres onglets - Affichage normal */}
          {activeTab !== 'themes' && (
            <>
              {filteredRessources.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-xl text-gray-600">
                    Aucune ressource disponible dans cette catégorie pour le moment.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRessources.map(ressource => (
                    <RessourceCard key={ressource.id} ressource={ressource} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Section d'aide */}
        <div className="mt-16 bg-blue-50 rounded-lg p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Besoin d'aide ?</h3>
          <p className="text-gray-600 text-center mb-6">
            Vous ne trouvez pas l'information que vous cherchez ? Nos bénévoles sont là pour vous aider 
            à naviguer dans ces ressources et vous accompagner dans vos démarches.
          </p>
          <div className="text-center">
            <a
              href="/contact"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Contactez-nous
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function RessourceCard({ ressource }: { ressource: any }) {
  const getIconForRessource = (ressource: any) => {
    if (ressource.url_video) return <Play size={20} className="text-red-500" />;
    if (ressource.fichier) return <FileText size={20} className="text-blue-500" />;
    return <ExternalLink size={20} className="text-green-500" />;
  };

  const handleAction = () => {
    if (ressource.url) {
      window.open(ressource.url, '_blank');
    } else if (ressource.fichier) {
      window.open(ressource.fichier.url, '_blank');
    } else if (ressource.url_video) {
      window.open(ressource.url_video, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center">
            {getIconForRessource(ressource)}
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-gray-800 mb-2">{ressource.titre}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{ressource.description}</p>
        
        <button
          onClick={handleAction}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
          disabled={!ressource.url}
        >
          <ExternalLink size={16} className="mr-2" />
          Consulter
        </button>
      </div>
    </div>
  );
}
