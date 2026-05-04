'use client';

import { Calendar, MapPin, Users, Clock, AlertTriangle, ExternalLink, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { strapiService, getLocalizedActualite, getLocalizedAlerte, type ActualiteItem, type AlerteItem } from '@/lib/strapi-service';
import ImageLightbox from './ImageLightbox';
import { useTranslation } from '@/lib/i18n-context';
import './activites.css';

// Composant d'image alternante
const AlternatingImage = () => {
  const { t } = useTranslation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [
    { src: "/3- Nos activités/Cours de français.jpg", alt: "Atelier de français", caption: t.activities.captions.french_courses },
    { src: "/images/1901.jpg", alt: "Espace 1901", caption: t.activities.captions.espace_1901 }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change d'image toutes les 4 secondes

    return () => clearInterval(interval);
  }, [images.length]);

  const currentImage = images[currentImageIndex];

  return (
    <div className="single-alternating-image">
      <div className="location-image">
        <img src={currentImage.src} alt={currentImage.alt} />
        <div className="image-caption">{currentImage.caption}</div>
      </div>
    </div>
  );
};

// Composant pour les images alternantes des permanences (2 images côte à côte)
const AlternatingLocationImages = ({ address }: { address: string }) => {
  const { t } = useTranslation();
  const [currentImageIndex1, setCurrentImageIndex1] = useState(0);
  const [currentImageIndex2, setCurrentImageIndex2] = useState(0);
  
  const images1 = [
    { src: "/3- Nos activités/Activités régulières - Permanences intérieur.jpg", alt: t.activities.captions.espace_1901 },
    { src: "/images/1901.jpg", alt: t.activities.captions.espace_1901 }
  ];

  const images2 = [
    { src: "/3- Nos activités/Activités régulières - Permanences extérieur.JPG", alt: t.activities.captions.kiosque },
    { src: "/images/kiosque.jpg", alt: t.activities.captions.kiosque }
  ];

  useEffect(() => {
    const interval1 = setInterval(() => {
      setCurrentImageIndex1((prevIndex) => (prevIndex + 1) % images1.length);
    }, 4000);

    const interval2 = setInterval(() => {
      setCurrentImageIndex2((prevIndex) => (prevIndex + 1) % images2.length);
    }, 4000);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
    };
  }, [images1.length, images2.length]);

  return (
    <div className="location-info">
      <div className="address">
        <MapPin size={16} />
        <a 
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-color hover:text-primary-color underline transition-colors"
        >
          {address}
        </a>
      </div>
      <div className="location-images-side-by-side">
        <div className="location-image">
          <img src={images1[currentImageIndex1].src} alt={images1[currentImageIndex1].alt} />
          <div className="image-caption">{t.activities.captions.espace_1901}</div>
        </div>
        <div className="location-image">
          <img src={images2[currentImageIndex2].src} alt={images2[currentImageIndex2].alt} />
          <div className="image-caption">{t.activities.captions.kiosque}</div>
        </div>
      </div>
    </div>
  );
};

// Mapping des catégories Strapi vers les onglets de la page
const mapCategorieToTab = (categorie: string): string => {
  switch (categorie) {
    case 'Journée Festive': return 'journees-festives';
    case 'Sortie': return 'sorties';
    case 'Atelier': return 'ateliers';
    case 'Action Militante': return 'actions-militantes';
    default: return 'journees-festives';
  }
};

const BCP47: Record<string, string> = {
  fr: 'fr-FR', en: 'en-GB', es: 'es-ES', ar: 'ar-SA',
  pt: 'pt-PT', ti: 'ti-ET', ps: 'ps-AF',
};

const formatDate = (dateString: string, locale: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString(BCP47[locale] ?? 'fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
};

export default function ActivitesWithStrapi() {
  const { t, locale } = useTranslation();
  const [activeMainTab, setActiveMainTab] = useState('regulieres');
  const [activeSubTab, setActiveSubTab] = useState('permanences');
  const [activeRealisationsTab, setActiveRealisationsTab] = useState('journees-festives');
  
  // États pour les données Strapi
  const [actualites, setActualites] = useState<ActualiteItem[]>([]);
  const [alertesCours, setAlertesCours] = useState<AlerteItem[]>([]);
  const [alertesPermanence, setAlertesPermanence] = useState<AlerteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // États pour le lightbox
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');
  const [lightboxAlt, setLightboxAlt] = useState('Image');

  // Charger les données depuis Strapi (re-fetch quand locale change pour avoir les traductions)
  useEffect(() => {
    const loadActualites = async () => {
      try {
        setLoading(true);
        const response = await strapiService.getActualites();
        const first = response.data[0];
        console.log(`[FETCH] locale=${locale} items=${response.data.length} first.Titre_en=${first?.Titre_en ?? 'UNDEFINED'}`);
        setActualites(response.data);
        setError(null);
      } catch (err) {
        console.error('Erreur lors du chargement des actualités:', err);
        setError('Impossible de charger les actualités');
      } finally {
        setLoading(false);
      }
    };

    // Charger les alertes
    const loadAlertes = async () => {
      try {
        const [cours, permanence] = await Promise.all([
          strapiService.getAlertesByCategorie('cours'),
          strapiService.getAlertesByCategorie('permanence'),
        ]);
        setAlertesCours(cours);
        setAlertesPermanence(permanence);
      } catch (err) {
        console.error('Erreur lors du chargement des alertes:', err);
      }
    };

    loadActualites();
    loadAlertes();
  }, [locale]);

  // Fonction pour détecter le type de fichier
  const getFileType = (url: string): 'image' | 'pdf' | 'webp' | 'unknown' => {
    const extension = url.toLowerCase().split('.').pop();
    if (extension === 'webp') {
      return 'webp';
    }
    if (['jpg', 'jpeg', 'png', 'gif'].indexOf(extension || '') !== -1) {
      return 'image';
    }
    if (extension === 'pdf') {
      return 'pdf';
    }
    return 'unknown';
  };

  // Composant pour gérer automatiquement la grille de photos
  const PhotoGrid = ({ images, altBase }: { 
    images: string[]; 
    altBase: string;
  }) => {
    if (!images || images.length === 0) return null;

    let gridClass = 'photo-grid ';
    if (images.length === 1) gridClass += 'single';
    else if (images.length === 2) gridClass += 'double';
    else if (images.length === 3) gridClass += 'triple';
    else gridClass += 'multiple';

    // Fonction pour ouvrir le lightbox
    const openLightbox = (imageSrc: string, altText: string) => {
      setLightboxImage(imageSrc);
      setLightboxAlt(altText);
      setLightboxOpen(true);
    };

    return (
      <div className={gridClass}>
        {images.map((src, index) => {
          const fileType = getFileType(src);
          
          // Traitement spécial pour les PDFs
          if (fileType === 'pdf') {
            return (
              <div key={index} className="pdf-container">
                <embed 
                  src={src}
                  type="application/pdf"
                  className="pdf-viewer"
                  title={`${altBase} PDF ${index + 1}`}
                />
                <div className="pdf-overlay">
                  <a 
                    href={src} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="pdf-link"
                  >
                    {t.activities.see_pdf}
                  </a>
                </div>
              </div>
            );
          }

          // Classes CSS dynamiques selon le type de fichier
          const imageClasses = [
            'auto-rotate-image',
            fileType === 'webp' ? 'webp-affiche' : ''
          ].filter(Boolean).join(' ');

          return (
            <img 
              key={index}
              src={src} 
              alt={`${altBase} ${index + 1}`}
              className={imageClasses}
              onClick={() => openLightbox(src, `${altBase} ${index + 1}`)}
              title={t.activities.click_enlarge}
            />
          );
        })}
      </div>
    );
  };

  // Composants utilitaires (repris de l'ancien composant)
  const ActivityAlert = ({ type, children }: { 
    type: 'info' | 'warning' | 'success'; 
    children: React.ReactNode;
  }) => (
    <div className={`activity-alert alert-${type} ${type === 'warning' ? 'alert-red' : ''}`}>
      <div className="alert-icon">
        <AlertTriangle size={20} />
      </div>
      <div className="alert-content">
        {children}
      </div>
    </div>
  );

  const WeekSchedule = ({ horaires }: { horaires: Record<string, string> }) => {
    const jours = [
      { key: 'lundi', nom: t.activities.days.monday, complet: t.activities.days.monday },
      { key: 'mardi', nom: t.activities.days.tuesday, complet: t.activities.days.tuesday },
      { key: 'mercredi', nom: t.activities.days.wednesday, complet: t.activities.days.wednesday },
      { key: 'jeudi', nom: t.activities.days.thursday, complet: t.activities.days.thursday },
      { key: 'vendredi', nom: t.activities.days.friday, complet: t.activities.days.friday },
      { key: 'samedi', nom: t.activities.days.saturday, complet: t.activities.days.saturday },
      { key: 'dimanche', nom: t.activities.days.sunday, complet: t.activities.days.sunday }
    ];

    return (
      <div className="planning-section">
        <h4 className="planning-title">{t.activities.planning_title}</h4>
        <div className="week-schedule">
          <div className="days-timeline">
            {jours.map((jour) => {
              const isActive = horaires && horaires[jour.key];
              return (
                <div 
                  key={jour.key} 
                  className={`day-card ${isActive ? 'active' : 'inactive'}`}
                  title={isActive ? `${jour.complet} : ${horaires[jour.key]}` : `${jour.complet} : ${t.activities.closed}`}
                >
                  <div className="day-name">{jour.nom}</div>
                  <div className="day-status">
                    {isActive ? (
                      <>
                        <div className="status-icon active">✓</div>
                        <div className="hours">{horaires[jour.key]}</div>
                      </>
                    ) : (
                      <div className="status-icon inactive">×</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const LocationInfo = ({ address, interiorPhoto, exteriorPhoto }: {
    address: string;
    interiorPhoto?: string;
    exteriorPhoto?: string;
  }) => (
    <div className="location-info">
      <div className="address">
        <MapPin size={16} />
        <a 
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-color hover:text-primary-color underline transition-colors"
        >
          {address}
        </a>
      </div>
      <div className="location-images-side-by-side">
        {interiorPhoto && (
          <div className="location-image">
            <img src={interiorPhoto} alt={t.activities.captions.interior_view} />
            <div className="image-caption">{t.activities.captions.espace_interior}</div>
          </div>
        )}
        {exteriorPhoto && (
          <div className="location-image">
            <img src={exteriorPhoto} alt={t.activities.captions.exterior_view} />
            <div className="image-caption">{t.activities.captions.kiosque_exterior}</div>
          </div>
        )}
      </div>
    </div>
  );

  // ONGLET A - ACTIVITÉS RÉGULIÈRES (hardcodé pour l'instant)
  const ActivitesRegulieresContent = () => {
    const subTabs = [
      { id: 'permanences', label: t.activities.tabs.permanences },
      { id: 'francais', label: t.activities.tabs.francais },
    ];

    const PermanencesContent = () => (
      <div className="activites-section">
        <div className="section-intro">
          <p>{t.activities.permanences_desc}</p>
        </div>
        {alertesPermanence.length > 0 && (
          <div className="alertes-section">
            {alertesPermanence.map(alerte => (
              <ActivityAlert key={alerte.id} type="warning">
                {getLocalizedAlerte(alerte, locale)}
              </ActivityAlert>
            ))}
          </div>
        )}
        <WeekSchedule horaires={{
          lundi: "14h00-17h00",
          mercredi: "14h00-17h00",
          vendredi: "9h00-12h00"
        }} />

        <div className="location-info">
          <div className="location-images-side-by-side">
            <div className="location-image">
              <img src="/3- Nos activités/Activités régulières - Permanences intérieur.jpg" alt={t.activities.captions.espace_1901} />
              <div className="image-caption">{t.activities.captions.espace_1901}</div>
              <div className="image-location-button">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("5 Rue aux Pareurs, 80100 Abbeville")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-btn"
                >
                  <MapPin size={14} />
                  {t.activities.locate}
                </a>
              </div>
            </div>
            <div className="location-image">
              <img src="/3- Nos activités/Activités régulières - Permanences extérieur.JPG" alt={t.activities.captions.kiosque} />
              <div className="image-caption">{t.activities.captions.kiosque}</div>
              <div className="image-location-button">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Allée du 8 mai 1945, 80100 Abbeville")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-btn"
                >
                  <MapPin size={14} />
                  {t.activities.locate}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );

    const FrancaisContent = () => (
      <div className="activites-section">
        <div className="section-intro">
          <p>{t.activities.french_desc}</p>
        </div>
        {alertesCours.length > 0 && (
          <div className="alertes-section">
            {alertesCours.map(alerte => (
              <ActivityAlert key={alerte.id} type="warning">
                {getLocalizedAlerte(alerte, locale)}
              </ActivityAlert>
            ))}
          </div>
        )}
        <WeekSchedule horaires={{
          mardi: "9h00-11h00",
          jeudi: "9h00-11h00",
          samedi: "10h00-12h00"
        }} />

        <div className="location-info">
          <AlternatingImage />
          <div className="image-location-button">
            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("5 Rue aux Pareurs, 80100 Abbeville")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="location-btn"
            >
              <MapPin size={14} />
              {t.activities.locate}
            </a>
          </div>
        </div>
      </div>
    );

    return (
      <div className="activites-regulieres">
        <div className="sub-tabs">
          <div className="tab-buttons">
            {subTabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-button ${activeSubTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveSubTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          <div className="tab-content">
            {activeSubTab === 'permanences' && <PermanencesContent />}
            {activeSubTab === 'francais' && <FrancaisContent />}
          </div>
        </div>
      </div>
    );
  };

  // ONGLET B - NOS ACTIONS RÉALISÉES (avec données Strapi)
  const RealisationsContent = () => {
    const subTabs = [
      { id: 'journees-festives', label: t.activities.tabs.festives },
      { id: 'sorties', label: t.activities.tabs.sorties },
      { id: 'ateliers', label: t.activities.tabs.ateliers },
      { id: 'actions-militantes', label: t.activities.tabs.divers }
    ];

    // Filtrer les actualités par catégorie
    const getActualitesByTabCategory = (tabId: string) => {
      switch (tabId) {
        case 'journees-festives':
          return actualites.filter(item => item.Categorie === 'Journée Festive');
        case 'sorties':
          return actualites.filter(item => item.Categorie === 'Sortie');
        case 'ateliers':
          return actualites.filter(item => item.Categorie === 'Atelier');
        case 'actions-militantes':
          return actualites.filter(item => item.Categorie === 'Action Militante');
        default:
          return [];
      }
    };

    const realisationsIntro: Record<string, string> = {
      'journees-festives': t.activities.realisations.festives_intro,
      'sorties': t.activities.realisations.sorties_intro,
      'actions-militantes': t.activities.realisations.militantes_intro,
      'ateliers': t.activities.realisations.ateliers_intro
    };

    const RenderActualitesList = ({ tabId }: { tabId: string }) => {
      const filteredActualites = getActualitesByTabCategory(tabId);

      if (loading) {
        return (
          <div className="loading-state">
            <p>{t.activities.loading}</p>
          </div>
        );
      }

      if (error) {
        return (
          <div className="error-state">
            <p>{t.activities.error_prefix}: {error}</p>
          </div>
        );
      }

      if (filteredActualites.length === 0) {
        return (
          <div className="empty-state">
            <p>{t.activities.no_items}</p>
          </div>
        );
      }

      return (
        <div className="realisations-section">
          <div className="section-intro">
            <p>{realisationsIntro[tabId as keyof typeof realisationsIntro]}</p>
          </div>
          <div className="events-list">
            {filteredActualites.map((actualite) => {
              const { titre, description } = getLocalizedActualite(actualite, locale);
              return (
                <div key={actualite.id} className="event-item">
                  <div className="event-date">{formatDate(actualite.Date, locale)}</div>
                  <h4 className="event-title">{titre}</h4>
                  <div className="event-content"><p>{description}</p></div>
                  <PhotoGrid images={strapiService.getImageUrls(actualite.Photos)} altBase={titre} />
                </div>
              );
            })}
          </div>
        </div>
      );
    };

    return (
      <div className="realisations">
        <div className="sub-tabs">
          <div className="tab-buttons">
            {subTabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-button ${activeRealisationsTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveRealisationsTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          <div className="tab-content">
            <RenderActualitesList tabId={activeRealisationsTab} />
          </div>
        </div>
      </div>
    );
  };

  // ONGLET C - NOS PROCHAINES ACTUALITÉS (avec données Strapi filtrées)
  const ActualitesContent = () => {
    const actualitesAVenir = actualites.filter(item => item.Categorie === 'A venir');

    if (loading) {
      return (
        <div className="actualites-section">
          <div className="loading-state">
            <p>{t.activities.loading}</p>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="actualites-section">
          <div className="error-state">
            <p>{t.activities.error_prefix}: {error}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="actualites-section">
        <div className="section-intro">
          <p>{t.activities.upcoming_intro}</p>
        </div>
        
        <div className="events-list">
          {actualitesAVenir.length > 0 ? (
            actualitesAVenir.map((actualite) => {
              const { titre, description } = getLocalizedActualite(actualite, locale);
              return (
                <div key={actualite.id} className="event-item">
                  <div className="event-date">{formatDate(actualite.Date, locale)}</div>
                  <h4 className="event-title">{titre}</h4>
                  <div className="event-content"><p>{description}</p></div>
                  <PhotoGrid images={strapiService.getImageUrls(actualite.Photos)} altBase={titre} />
                </div>
              );
            })
          ) : (
            <div className="empty-state">
              <p>{t.activities.no_upcoming}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Rendu principal
  const mainTabs = [
    { id: 'regulieres', label: t.activities.tabs.main_regulieres },
    { id: 'realisations', label: t.activities.tabs.main_realisations },
    { id: 'actualites', label: t.activities.tabs.main_actualites }
  ];

  return (
    <>
      <div className="page-container">
        <div className="hero-banner">
          <div className="hero-content">
            <h1 className="hero-title">{t.activities.page_title}</h1>
            <p className="hero-description">{t.activities.hero_description}</p>
          </div>
        </div>

        <div className="main-content">
          <div className="main-tabs">
            <div className="tab-buttons">
              {mainTabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`tab-button ${activeMainTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveMainTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            
            <div className="tab-content">
              {activeMainTab === 'regulieres' && <ActivitesRegulieresContent />}
              {activeMainTab === 'realisations' && <RealisationsContent />}
              {activeMainTab === 'actualites' && <ActualitesContent />}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <ImageLightbox
        image={lightboxImage}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        alt={lightboxAlt}
      />
    </>
  );
}
