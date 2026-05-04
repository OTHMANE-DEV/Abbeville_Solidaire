'use client';

import { Calendar, MapPin, Users, Clock, AlertTriangle, ExternalLink, ChevronRight } from 'lucide-react';
import { formatDate, type MarkdownContent } from '@/lib/types';
import { useState } from 'react';
import './activites.css';

interface ActivitesClientProps {
  activitesRegulieres: MarkdownContent[];
  realisations: MarkdownContent[];
  actualites: MarkdownContent[];
}

export default function ActivitesClient({ activitesRegulieres, realisations, actualites }: ActivitesClientProps) {
  const [activeMainTab, setActiveMainTab] = useState('regulieres');
  const [activeSubTab, setActiveSubTab] = useState('permanences');
  const [activeRealisationsTab, setActiveRealisationsTab] = useState('journees-festives');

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

    return (
      <div className={gridClass}>
        {images.map((src, index) => (
          <img 
            key={index}
            src={src} 
            alt={`${altBase} ${index + 1}`}
            onClick={() => {
              // Optionnel : ajouter un lightbox ici plus tard
              console.log(`Clic sur image: ${src}`);
            }}
          />
        ))}
      </div>
    );
  };

  // Composants utilitaires
  const ActivityAlert = ({ type, children }: { 
    type: 'info' | 'warning' | 'success'; 
    children: React.ReactNode;
  }) => (
    <div className={`activity-alert alert-${type}`}>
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
      { key: 'lundi', nom: 'Lundi', complet: 'Lundi' },
      { key: 'mardi', nom: 'Mardi', complet: 'Mardi' },
      { key: 'mercredi', nom: 'Mercredi', complet: 'Mercredi' },
      { key: 'jeudi', nom: 'Jeudi', complet: 'Jeudi' },
      { key: 'vendredi', nom: 'Vendredi', complet: 'Vendredi' },
      { key: 'samedi', nom: 'Samedi', complet: 'Samedi' },
      { key: 'dimanche', nom: 'Dimanche', complet: 'Dimanche' }
    ];

    return (
      <div className="planning-section">
        <h4 className="planning-title">Planning de la semaine</h4>
        <div className="week-schedule">
          <div className="days-timeline">
            {jours.map((jour) => {
              const isActive = horaires && horaires[jour.key];
              return (
                <div 
                  key={jour.key} 
                  className={`day-card ${isActive ? 'active' : 'inactive'}`}
                  title={isActive ? `${jour.complet} : ${horaires[jour.key]}` : `${jour.complet} : Fermé`}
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
            <img src={interiorPhoto} alt="Vue intérieur" />
            <div className="image-caption">Espace 1901 - Intérieur</div>
          </div>
        )}
        {exteriorPhoto && (
          <div className="location-image">
            <img src={exteriorPhoto} alt="Vue extérieur" />
            <div className="image-caption">Kiosque - Extérieur</div>
          </div>
        )}
      </div>
    </div>
  );

  // ONGLET A - ACTIVITÉS RÉGULIÈRES
  const ActivitesRegulieresContent = () => {
    const subTabs = [
      { id: 'permanences', label: 'Permanences' },
      { id: 'francais', label: 'Ateliers de français' },
      // Sous-parties extensibles pour futures activités
      // { id: 'musique', label: 'Musique' },
      // { id: 'theatre', label: 'Théâtre' },
      // { id: 'cuisine', label: 'Cuisine' },
      // { id: 'maraudes', label: 'Maraudes' },
    ];

    const PermanencesContent = () => (
      <div className="activity-section">
        <h3 className="activity-title">Permanences</h3>
        
        {/* Système d'alerte configurable */}
        <ActivityAlert type="warning">
          Attention, il pleut ! La permanence aura lieu à l'Espace 1901.
        </ActivityAlert>

        <div className="activity-content">
          <p>
            Chaque mercredi, entre <strong>15h30 et 17h30</strong>, des bénévoles d'Abbeville Solidaire 
            assurent une permanence. L'occasion d'un goûter convivial et de jeux de société, 
            d'un moment de partages et d'échanges. L'occasion aussi d'une écoute des 
            besoins des exilés, et d'un appui personnalisé à leur situation.
          </p>
        </div>

        {/* Frise de temps */}
        <WeekSchedule horaires={{
          mercredi: '15h30 - 17h30'
        }} />

        {/* Lieux avec photos cliquables */}
        <LocationInfo 
          address="5 rue aux Pareurs, Abbeville"
          interiorPhoto="/2- Qui sommes-nous/1901.jpg"
          exteriorPhoto="/3- Nos activités/Activités régulières - Permanences extérieur.JPG"
        />
        
        <div className="location-notes">
          <p>
            <strong>La permanence a généralement lieu au <a 
              href="https://www.google.com/maps/search/?api=1&query=5%20rue%20aux%20Pareurs%2C%20Abbeville"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-color hover:text-primary-color underline transition-colors"
            >
              5 rue aux Pareurs, à l'Espace 1901
            </a>.</strong>
          </p>
          <p>
            Quand la météo le permet, la permanence a lieu dehors, près du kiosque proche de la piscine.
          </p>
        </div>
      </div>
    );

    const FrancaisContent = () => (
      <div className="activity-section">
        <h3 className="activity-title">Ateliers de français</h3>
        
        {/* Alerte personnalisable */}
        <ActivityAlert type="info">
          Les ateliers de français s'arrêtent durant les vacances scolaires. Ils reprendront le mercredi 3 septembre.
        </ActivityAlert>

        <div className="activity-content">
          <p>
            Abbeville Solidaire assure des ateliers d'initiation au français, <strong>4 fois par semaine</strong>. 
            Il s'agit d'ateliers <strong>gratuits, ouverts à tous</strong>, et ils sont organisés selon 3 niveaux de 
            connaissance de la langue française : débutant total, débutant apprenant, besoins de consolidations.
          </p>
          
          <p>
            Les cours de français se déroulent à <strong><a 
              href="https://www.google.com/maps/search/?api=1&query=5%20rue%20aux%20Pareurs%2C%20Abbeville"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-color hover:text-primary-color underline transition-colors"
            >
              l'Espace 1901, 5 rue aux Pareurs
            </a></strong>.
          </p>
        </div>

        {/* Planning de la semaine avec tableau détaillé */}
        <WeekSchedule horaires={{
          lundi: '10h - 12h',
          mardi: '10h - 12h',
          mercredi: '10h - 12h',
          jeudi: '10h - 12h'
        }} />

        {/* Photos côte à côte en bas */}
        <div className="location-images-side-by-side">
          <div className="location-image">
            <img src="/2- Qui sommes-nous/1901.jpg" alt="Vue intérieur" />
            <div className="image-caption">Espace 1901 - Intérieur</div>
          </div>
          <div className="location-image">
            <img src="/3- Nos activités/Activités régulières - Permanences extérieur.JPG" alt="Vue extérieur" />
            <div className="image-caption">Kiosque - Extérieur</div>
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

  // ONGLET B - NOS RÉALISATIONS (4 sous-onglets thématiques)
  const RealisationsContent = () => {
    const subTabs = [
      { id: 'journees-festives', label: 'Journées festives' },
      { id: 'sorties', label: 'Sorties' },
      { id: 'ateliers', label: 'Ateliers' },
      { id: 'actions-militantes', label: 'Divers' }
    ];

    const JourneesFestivesContent = () => (
      <div className="realisations-section">
        <div className="section-intro">
          <p>
            Plusieurs fois par an, Abbeville Solidaire organise des fêtes. Ces évènements permettent 
            à chacun de se retrouver, d'exprimer ses talents de cuisinier, de danseur, ou de chanteur.
          </p>
        </div>
        
        <div className="events-list">
          <div className="event-item">
            <div className="event-date">Vendredi 18 juillet 2025</div>
            <h4 className="event-title">Soirée contes</h4>
            <div className="event-content">
              <p>
                Vendredi 18 juillet, sous le dôme d'Abbeville plage, une soirée "contes du 
                monde" a été organisée en partenariat avec Prelude.
                Des contes congolais, géorgien, salvadorien, polonais, algérien, coréen ont 
                été lus par des adultes et des enfants, tous très émus. Nous avons également 
                profité d'intermèdes musicaux grâce à Christian. Un buffet avant et après le 
                spectacle a permis un moment de convivialité entre spectateurs et conteurs.
              </p>
            </div>
            <PhotoGrid 
              images={[
                "/1- Accueil/Nos actualités - Soirée contes (1).jpg",
                "/1- Accueil/Nos actualités - Soirée contes (2).jpg",
                "/1- Accueil/Nos actualités - Soirée contes (3).jpg"
              ]}
              altBase="Soirée contes"
            />
          </div>

          <div className="event-item">
            <div className="event-date">Juin 2025</div>
            <h4 className="event-title">Fête Maracajou</h4>
            <div className="event-content">
              
            </div>
            <PhotoGrid 
              images={[
                "/3- Nos activités/Journées festives - Maracaju (1).jpg",
                "/3- Nos activités/Journées festives - Maracaju (2).jpg"
              ]}
              altBase="Fête Maracajou"
            />
          </div>

          <div className="event-item">
            <div className="event-date">Novembre 2025</div>
            <h4 className="event-title">Journée internationale des droits de l'enfant</h4>
            <div className="event-content">
              <p>
                Événement de sensibilisation avec ateliers ludiques et informatifs pour les familles. 
                Une journée dédiée aux droits de l'enfant avec des activités éducatives et festives.
              </p>
            </div>
          </div>
        </div>
      </div>
    );

    const SortiesContent = () => (
      <div className="realisations-section">
        <div className="section-intro">
          <p>
            Des sorties variées sont organisées occasionnellement, notamment au moment des vacances scolaires 
            (randonnées, mer, soirées culturelles, contes...).
          </p>
        </div>
        
        <div className="events-list">
          <div className="event-item">
            <div className="event-date">Jeudi 17 juillet 2025</div>
            <h4 className="event-title">Sortie à la mer</h4>
            <div className="event-content">
              <p>
                Jeudi 17 juillet, 70 personnes ont pu participer à une sortie toute la journée à 
                la mer, direction Mers-les-Bains. Nous avons pris le bus devant la gare 
                d'Abbeville et profité de la plage de galets avec vue sur les magnifiques 
                falaises entre Picardie et Normandie. Des courageux se sont baignés, 
                d'autres se sont prélassés en discutant, tandis que les enfants jouaient dans 
                le sable ou au ballon. Un bol d'air estival !
              </p>
            </div>
            <PhotoGrid 
              images={[
                "/1- Accueil/Nos actualités - sortie à la mer à Mers (1).jpg",
                "/1- Accueil/Nos actualités - sortie à la mer à Mers (2).jpg",
                "/1- Accueil/Nos actualités - sortie à la mer à Mers (3).jpg"
              ]}
              altBase="Sortie mer"
            />
          </div>

          <div className="event-item">
            <div className="event-date">11 juillet 2025</div>
            <h4 className="event-title">Sortie Bouvaque dessinée</h4>
            <div className="event-content">
              <p>
                Le 11 juillet, Marie et Gotié, deux artistes (dessin et sérigraphie) amiénois 
                ont proposé des expériences à partir d'installations fabriquées et installées à 
                la Bouvaque, afin de varier les points de vue et le dessin de paysages avec 
                diverses techniques.
              </p>
            </div>
          </div>
        </div>
      </div>
    );

    const AteliersContent = () => (
      <div className="realisations-section">
        <div className="section-intro">
          <p>
            Des ateliers de cuisine ont pu voir le jour avec l'APAP. Des ateliers de Relaxation par 
            la musique ont été organisés par Myriam Oger.
          </p>
        </div>
        
        <div className="events-list">
          <div className="event-item">
            <div className="event-date">2025</div>
            <h4 className="event-title">Ateliers cuisine</h4>
            <div className="event-content">
              <p>
                Ateliers de cuisine interculturelle organisés en partenariat avec l'APAP, 
                permettant de découvrir les saveurs du monde et de créer des liens autour de la gastronomie.
              </p>
            </div>
            <PhotoGrid 
              images={[
                "/3- Nos activités/Cuisine (1).JPG",
                "/3- Nos activités/Cuisine (5).JPG",
                "/3- Nos activités/Cuisine (7).JPG",
                "/3- Nos activités/Cuisine (8).jpg"
              ]}
              altBase="Atelier cuisine"
            />
          </div>

          <div className="event-item">
            <div className="event-date">2025</div>
            <h4 className="event-title">Musique et relaxation</h4>
            <div className="event-content">
              <p>
                Ateliers de relaxation par la musique organisés par Myriam Oger, 
                offrant des moments de détente et de bien-être à tous les participants.
              </p>
            </div>
            <PhotoGrid 
              images={["/3- Nos activités/Atelier musique et relaxation.jpeg"]}
              altBase="Atelier musique"
            />
          </div>
        </div>
      </div>
    );

    const ActionsMilitantesContent = () => (
      <div className="realisations-section">
        <div className="section-intro">
          <p>
            Il arrive qu'Abbeville Solidaire soutienne des exilés dont la situation 
            est particulièrement critique, généralement par des entrevues avec les autorités. 
            Parfois par des manifestations de soutien.
          </p>
        </div>
        
        <div className="events-list">
          <div className="event-item">
            <div className="event-date">2025</div>
            <h4 className="event-title">Manifestation en soutien à Margarida</h4>
            <div className="event-content">
            
            </div>
            <PhotoGrid 
              images={["/3- Nos activités/Manifestation en soutien à Margarida.jpg"]}
              altBase="Manifestation de soutien"
            />
          </div>
        </div>
      </div>
    );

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
            {activeRealisationsTab === 'journees-festives' && <JourneesFestivesContent />}
            {activeRealisationsTab === 'sorties' && <SortiesContent />}
            {activeRealisationsTab === 'ateliers' && <AteliersContent />}
            {activeRealisationsTab === 'actions-militantes' && <ActionsMilitantesContent />}
          </div>
        </div>
      </div>
    );
  };

  // ONGLET C - NOS ACTUALITÉS  
  const ActualitesContent = () => (
    <div className="actualites-section">
      <div className="section-intro">
        <p>Suivez nos dernières actualités et événements à venir.</p>
      </div>
      
      <div className="events-list">
        <div className="no-activities">
          <p>Pas d'actualités à venir.</p>
        </div>
      </div>
    </div>
  );

  const mainTabs = [
    { id: 'regulieres', label: 'A - Activités régulières', content: <ActivitesRegulieresContent /> },
    { id: 'realisations', label: 'B - Nos réalisations', content: <RealisationsContent /> },
    { id: 'actualites', label: 'C - Nos actualités', content: <ActualitesContent /> }
  ];

  return (
    <div className="activites-page">
      <h1>Nos activités</h1>
      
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
          {mainTabs.find(tab => tab.id === activeMainTab)?.content}
        </div>
      </div>
    </div>
  );
}
