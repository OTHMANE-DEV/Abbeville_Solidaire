"use client";

import { Users, Heart, Target, MapPin, Clock, Phone, Mail, FileText, GraduationCap, HandHeart, Building2, Calendar, Download, ExternalLink, User, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { useTranslation } from '@/lib/i18n-context';
import './qui-sommes-nous.css';

export default function QuiSommesNousPage() {
  const { t } = useTranslation();
  // Carrousel d'images des activités
  const imagesActivites = [
    "/3- Nos activités/Cours de français.jpg",
    "/3- Nos activités/Cuisine (1).JPG",
    "/3- Nos activités/Cuisine (5).JPG",
    "/3- Nos activités/Atelier musique et relaxation.jpeg",
    "/3- Nos activités/Activités régulières - Permanences intérieur.jpg",
    "/3- Nos activités/Journées festives - Maracaju (1).jpg",
    "/3- Nos activités/Manifestation en soutien à Margarida.jpg"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [stephanieImage, setStephanieImage] = useState("/2- Qui sommes-nous/Stéphanie.JPG");
  const [currentBenevoleIndex, setCurrentBenevoleIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const benevolesPerPage = 5; // Nombre de portraits par page
  const portraitsVisibles = 1; // Nombre de portraits qui défilent à la fois
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % imagesActivites.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [imagesActivites.length]);

  // Défilement automatique des portraits toutes les 2 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBenevoleIndex((prevIndex) => 
        (prevIndex + 1) % benevoles.length // Défile de 1 portrait à la fois
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []); // Pas de dépendance pour éviter les re-renders

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? imagesActivites.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => 
      (prevIndex + 1) % imagesActivites.length
    );
  };

  const benevoles = [
    {
      nom: "Brigitte",
      role: "Coordinatrice",
      photo: "/2- Qui sommes-nous/Brigitte.JPG",
      hasPhoto: true
    },
    {
      nom: "Emmanuel",
      role: "Trésorier",
      photo: "/2- Qui sommes-nous/Emmanuel.jpg",
      hasPhoto: true
    },
    {
      nom: "Stéphane",
      role: "Secrétaire",
      photo: "/2- Qui sommes-nous/Stéphane.JPG",
      hasPhoto: true
    },
    {
      nom: "Huberte",
      role: "Membre actif",
      photo: "/2- Qui sommes-nous/huberte.jpg",
      hasPhoto: true
    },
    {
      nom: "Valérie",
      role: "Membre actif",
      photo: "/2- Qui sommes-nous/valeriee.jpg",
      hasPhoto: true
    },
    {
      nom: "Francis",
      role: "Bénévole",
      photo: "/2- Qui sommes-nous/francis.jpg",
      hasPhoto: true
    },
    {
      nom: "Marie-Joe",
      role: "Bénévole",
      photo: "/2- Qui sommes-nous/marie-joe.jpg",
      hasPhoto: true
    },
    {
      nom: "Christophe",
      role: "Formateur",
      photo: "/2- Qui sommes-nous/Christophe et.jpg",
      hasPhoto: true
    },
    {
      nom: "Xavier",
      role: "Responsable communication",
      photo: "/2- Qui sommes-nous/Xavier.jpg",
      hasPhoto: true
    },
    {
      nom: "David",
      role: "Bénévole",
      photo: "/2- Qui sommes-nous/David.JPG",
      hasPhoto: true
    },
    {
      nom: "Sylvaine",
      role: "Bénévole",
      photo: "/2- Qui sommes-nous/Sylvaine.jpg",
      hasPhoto: true
    },
    {
      nom: "Blandine",
      role: "Bénévole",
      photo: "/2- Qui sommes-nous/Blandine.JPG",
      hasPhoto: true
    },
    {
      nom: "Fanfan",
      role: "Bénévole",
      photo: "/2- Qui sommes-nous/Fanfan.jpg",
      hasPhoto: true
    }
  ];

  // Fonctions pour la navigation des bénévoles (navigation manuelle)
  const goToPreviousBenevoles = () => {
    setCurrentBenevoleIndex((prevIndex) => 
      prevIndex === 0 ? benevoles.length - 1 : prevIndex - 1
    );
  };

  const goToNextBenevoles = () => {
    setCurrentBenevoleIndex((prevIndex) => 
      (prevIndex + 1) % benevoles.length
    );
  };

  const totalPages = Math.ceil(benevoles.length / benevolesPerPage);

  // Fonction pour obtenir exactement 5 portraits visibles
  const getVisibleBenevoles = () => {
    const visible = [];
    for (let i = 0; i < 5; i++) {
      const index = (currentBenevoleIndex + i) % benevoles.length;
      visible.push({...benevoles[index], displayIndex: i});
    }
    return visible;
  };

  const visibleBenevoles = getVisibleBenevoles();

  const valeurs = [
    {
      titre: "L'hospitalité comme droit naturel",
      description: "Nous nous réclamons de la valeur de l'hospitalité qui fait partie du droit naturel."
    },
    {
      titre: "Sensibilité à la détresse humaine",
      description: "Notre conception de l'humanité nous rend sensibles à la détresse de nos semblables."
    },
    {
      titre: "Respect de la dignité",
      description: "Nous sommes convaincus que tout être humain a droit au respect de sa dignité."
    },
    {
      titre: "Diversité comme richesse",
      description: "Notre association rassemble des personnes d'horizons divers, diversité qui constitue une véritable richesse."
    }
  ];

  const actions = [
    {
      titre: "Apprentissage du français",
      description: "Des cours ont lieu plusieurs fois par semaine",
      icone: GraduationCap
    },
    {
      titre: "Création du lien social",
      description: "Découvertes et échanges au travers d'événements conviviaux ou culturels réunissant exilés et citoyens",
      icone: Users
    },
    {
      titre: "Aide matérielle",
      description: "Amélioration du confort par des dons en nature ou financiers",
      icone: HandHeart
    },
    {
      titre: "Accompagnement administratif",
      description: "Soutien dans les démarches auprès de l'OFPRA, OFFI, CNDA et Préfecture",
      icone: FileText
    },
    {
      titre: "Épanouissement des enfants",
      description: "Accompagnement dans la scolarité, activités sportives, culturelles et recherche de stages",
      icone: Heart
    },
    {
      titre: "Sensibilisation",
      description: "Connaître et faire connaître la situation des exilés",
      icone: Target
    }
  ];

  const partenaires = [
    "Réseau Education Sans Frontières",
    "Secours Catholique",
    "Secours Populaire", 
    "Coallia",
    "Apremis",
    "Udaus",
    "Syndicats",
    "Citoyens solidaires"
  ];

  return (
    <Layout>
      <div className="qui-sommes-nous-container">
        <h1 className="qui-sommes-nous-title">
          {t.about.page_title}
        </h1>

        {/* Section Origine */}
        <section className="qui-sommes-nous-section">
          <h2 className="section-title">{t.about.origin.title}</h2>
          <div className="card">
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.origin.content}
            </p>
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.origin.additional}
            </p>
          </div>
        </section>

        {/* Section Mission */}
        <section className="qui-sommes-nous-section">
          <h2 className="section-title">{t.about.mission.title}</h2>
          <div className="card">
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.mission.content}
            </p>
          </div>
        </section>

        {/* Carrousel d'images des activités */}
        <section className="qui-sommes-nous-section">
          <h2 className="section-title">{t.about.activities_images.title}</h2>
          <div className="card">
            <div className="image-container">
              <img 
                src={imagesActivites[currentImageIndex]}
                alt={`Activité ${currentImageIndex + 1}`}
              />
              
              {/* Boutons de navigation */}
              <button
                onClick={goToPrevious}
                className="carousel-nav-btn prev"
              >
                <ChevronLeft size={20} />
              </button>
              
              <button
                onClick={goToNext}
                className="carousel-nav-btn next"
              >
                <ChevronRight size={20} />
              </button>

              {/* Indicateurs */}
              <div className="carousel-indicators">
                {imagesActivites.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`carousel-indicator ${index === currentImageIndex ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>
            
            <p className="text-text-color" style={{
              lineHeight: '1.7', 
              marginTop: '1rem',
              textAlign: 'center',
              fontStyle: 'italic'
            }}>
              {t.about.activities_images.description}
            </p>
          </div>
        </section>

        {/* Section Actions */}
        <section className="qui-sommes-nous-section">
          <h2 className="section-title">{t.about.actions.title}</h2>
          <div className="card">
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.actions.intro}
            </p>
            <ul className="text-text-color mb-lg" style={{listStyleType: 'disc', paddingLeft: '1.5rem'}}>
              <li style={{marginBottom: '0.75rem'}}><strong>{t.about.actions_list.french_bold}</strong>{t.about.actions_list.french_rest}</li>
              <li style={{marginBottom: '0.75rem'}}><strong>{t.about.actions_list.social_bold}</strong>{t.about.actions_list.social_rest}</li>
              <li style={{marginBottom: '0.75rem'}}><strong>{t.about.actions_list.material_bold}</strong>{t.about.actions_list.material_rest}</li>
              <li style={{marginBottom: '0.75rem'}}><strong>{t.about.actions_list.support_bold}</strong>{t.about.actions_list.support_rest}</li>
              <li style={{marginBottom: '0.75rem'}}><strong>{t.about.actions_list.children_bold}</strong>{t.about.actions_list.children_rest}</li>
              <li style={{marginBottom: '0.75rem'}}><strong>{t.about.actions_list.awareness_bold}</strong>{t.about.actions_list.awareness_rest}</li>
            </ul>
          </div>
        </section>

        {/* Section Fonctionnement */}
        <section className="qui-sommes-nous-section">
          <h2 className="section-title">{t.about.governance.title}</h2>
          <div className="card">
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.governance.ca}
            </p>
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.governance.volunteers}
            </p>
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.governance.funding}
            </p>
            
            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              backgroundColor: 'rgba(255, 247, 237, 0.8)',
              borderRadius: '0.5rem',
              border: '1px solid rgba(255, 133, 51, 0.3)'
            }}>
              <div style={{display: 'flex', alignItems: 'center'}}>
                <Download style={{marginRight: '0.5rem', width: '1.25rem', height: '1.25rem', color: '#FF8533'}} />
                <a 
                  href="/2- Qui sommes-nous/statuts-abbeville-solidaire.pdf" 
                  download
                  className="hover-link-orange"
                  style={{
                    color: '#FF8533',
                    fontWeight: '500',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                >
                  {t.about.governance.statutes_download}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section Partenariats */}
        <section className="qui-sommes-nous-section">
          <h2 className="section-title">{t.about.partnership.title}</h2>
          <div className="card">
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.partnership.content}
            </p>
            <p className="text-text-color mb-lg" style={{lineHeight: '1.7'}}>
              {t.about.partnership.partners_list}
            </p>
          </div>
        </section>

        {/* Section Bénévoles */}
        <section className="qui-sommes-nous-section">
          <h2 className="section-title">{t.about.team.some_volunteers}</h2>
          <div className="card">
            <p className="text-text-color" style={{lineHeight: '1.7', marginBottom: '2rem'}}>
              {t.about.team.description}
            </p>

            <div className="benevolat-container">
              {/* Container responsive pour les cartes bénévoles */}
              <div className="benevolat-grid">
                {visibleBenevoles.map((benevole, index) => (
                  <div
                    key={`${benevole.nom}-${benevole.displayIndex}`}
                    className="benevolat-card"
                  >
                    <div className="benevolat-photo"
                        onClick={benevole.nom === 'Stéphanie' ? () => {
                          setStephanieImage(prev =>
                            prev === "/2- Qui sommes-nous/Stéphanie.JPG"
                              ? "/images/ragondin.jpeg"
                              : "/2- Qui sommes-nous/Stéphanie.JPG"
                          );
                        } : undefined}
                        title={benevole.nom === 'Stéphanie' ? 'Cliquez pour changer l\'image !' : undefined}
                        style={{
                          cursor: benevole.nom === 'Stéphanie' ? 'pointer' : 'default',
                        }}
                      >
                        <img
                          src={benevole.photo}
                          alt={benevole.nom}
                          style={{
                            objectPosition:
                              benevole.nom === 'Christophe' ? '95% center' :
                              benevole.nom === 'Xavier' ? '95% 10%' :
                              benevole.nom === 'Blandine' ? '50% 5%' :
                              'center',
                          }}
                        />
                      </div>
                    <h3 className="benevolat-name">
                      {benevole.nom}
                    </h3>
                  </div>
                ))}
              </div>
            </div>            {/* Boutons de navigation pour mobile */}
            {isMobile && (
              <div className="benevoles-nav-buttons">
                <button
                  onClick={goToPreviousBenevoles}
                  className="benevoles-nav-btn"
                >
                  {t.about.team.previous}
                </button>
                <button
                  onClick={goToNextBenevoles}
                  className="benevoles-nav-btn"
                >
                  {t.about.team.next}
                </button>
              </div>
            )}

            {/* Indicateurs de page */}
            {totalPages > 1 && (
              <div className="pagination-indicators">
                {Array.from({length: totalPages}, (_, pageIndex) => (
                  <button
                    key={pageIndex}
                    onClick={() => setCurrentBenevoleIndex(pageIndex * benevolesPerPage)}
                    className={`pagination-dot ${Math.floor(currentBenevoleIndex / benevolesPerPage) === pageIndex ? 'active' : ''}`}
                  />
                ))}
                <span className="pagination-counter">
                  {Math.floor(currentBenevoleIndex / benevolesPerPage) + 1} / {totalPages}
                </span>
              </div>
            )}

            {/* Texte d'appel à l'action */}
            <div className="cta-section">
              <p className="cta-text">
                {t.about.team.cta}
              </p>
              
              <Link 
                href="/adhesion" 
                className="cta-button"
              >
                <Heart size={18} />
                {t.about.team.join}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
