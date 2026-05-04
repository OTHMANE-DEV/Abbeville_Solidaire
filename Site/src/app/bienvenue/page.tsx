'use client';

import { useState } from 'react';
import { 
  MapPin, Phone, Clock, Users, Heart, Home, Briefcase, GraduationCap, 
  Scale, Trophy, AlertTriangle, Shield, Stethoscope, Building, 
  GamepadIcon, Music, Camera, Book, Car, Palette, ShoppingCart, 
  Utensils, Plus, Bus, Mail, MapPinIcon, Map
} from 'lucide-react';
import dynamic from 'next/dynamic';
import Layout from '@/components/Layout';
const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'), { ssr: false });
import { geocodeMultipleAddresses } from '@/lib/geocoding';
import { useTranslation } from '@/lib/i18n-context';
import './bienvenue.css';

// Types pour les sections de bienvenue
interface SectionBienvenue {
  id: string;
  titre: string;
  icone: JSX.Element;
  contenu: {
    titre: string;
    description: string;
    details?: string[];
    contacts?: { nom: string; telephone: string; email?: string; adresse?: string; horaires?: string }[];
  }[];
}

export default function BienvenuePage() {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState<string>('associations-caritatives');
  const [activeSubTab, setActiveSubTab] = useState<string>('tab-0');

  // Fonction pour zoomer sur un marqueur de la carte
  const handleZoomToMarker = (markerId: number) => {
    if (typeof window !== 'undefined' && window.zoomToMarker) {
      window.zoomToMarker(markerId);
    }
  };

  const sections: SectionBienvenue[] = [
    {
      id: 'associations-caritatives',
      titre: t.bienvenue.sections.shopping.titre,
      icone: <Heart size={24} />,
      contenu: [
        {
          titre: t.bienvenue.sections.shopping.food.titre,
          description: t.bienvenue.sections.shopping.food.description,
          details: t.bienvenue.sections.shopping.food.details as any,
          contacts: t.bienvenue.sections.shopping.food.contacts as any,
        },
        {
          titre: t.bienvenue.sections.shopping.support.titre,
          description: t.bienvenue.sections.shopping.support.description,
          details: t.bienvenue.sections.shopping.support.details as any,
          contacts: t.bienvenue.sections.shopping.support.contacts as any,
        },
        {
          titre: t.bienvenue.sections.shopping.secondhand.titre,
          description: t.bienvenue.sections.shopping.secondhand.description,
          details: t.bienvenue.sections.shopping.secondhand.details as any,
          contacts: t.bienvenue.sections.shopping.secondhand.contacts as any,
        }
      ]
    },
    {
      id: 'soins-medicaux',
      titre: t.bienvenue.sections.medical.titre,
      icone: <Stethoscope size={24} />,
      contenu: [
        {
          titre: t.bienvenue.sections.medical.free_care.titre,
          description: t.bienvenue.sections.medical.free_care.description,
          details: t.bienvenue.sections.medical.free_care.details as any,
          contacts: t.bienvenue.sections.medical.free_care.contacts as any,
        },
        {
          titre: t.bienvenue.sections.medical.sexual_health.titre,
          description: t.bienvenue.sections.medical.sexual_health.description,
          details: t.bienvenue.sections.medical.sexual_health.details as any,
          contacts: t.bienvenue.sections.medical.sexual_health.contacts as any,
        },
        {
          titre: t.bienvenue.sections.medical.pmi.titre,
          description: t.bienvenue.sections.medical.pmi.description,
          details: t.bienvenue.sections.medical.pmi.details as any,
          contacts: t.bienvenue.sections.medical.pmi.contacts as any,
        },
        {
          titre: t.bienvenue.sections.medical.mdsi.titre,
          description: t.bienvenue.sections.medical.mdsi.description,
          details: t.bienvenue.sections.medical.mdsi.details as any,
          contacts: t.bienvenue.sections.medical.mdsi.contacts as any,
        }
      ]
    },
    {
      id: 'transports',
      titre: t.bienvenue.sections.transport.titre,
      icone: <Bus size={24} />,
      contenu: [
        {
          titre: t.bienvenue.sections.transport.train.titre,
          description: t.bienvenue.sections.transport.train.description,
          details: t.bienvenue.sections.transport.train.details as any,
          contacts: t.bienvenue.sections.transport.train.contacts as any,
        },
        {
          titre: t.bienvenue.sections.transport.bus.titre,
          description: t.bienvenue.sections.transport.bus.description,
          details: t.bienvenue.sections.transport.bus.details as any,
          contacts: t.bienvenue.sections.transport.bus.contacts as any,
        }
      ]
    },
    {
      id: 'etablissements-scolaires',
      titre: t.bienvenue.sections.schools.titre,
      icone: <GraduationCap size={24} />,
      contenu: [
        {
          titre: t.bienvenue.sections.schools.maternelle.titre,
          description: t.bienvenue.sections.schools.maternelle.description,
          details: t.bienvenue.sections.schools.maternelle.details as any,
          contacts: t.bienvenue.sections.schools.maternelle.contacts as any,
        },
        {
          titre: t.bienvenue.sections.schools.elementaire.titre,
          description: t.bienvenue.sections.schools.elementaire.description,
          details: t.bienvenue.sections.schools.elementaire.details as any,
          contacts: t.bienvenue.sections.schools.elementaire.contacts as any,
        },
        {
          titre: t.bienvenue.sections.schools.secondaire.titre,
          description: t.bienvenue.sections.schools.secondaire.description,
          details: t.bienvenue.sections.schools.secondaire.details as any,
          contacts: t.bienvenue.sections.schools.secondaire.contacts as any,
        }
      ]
    },
    {
      id: 'services-publics',
      titre: t.bienvenue.sections.public_services.titre,
      icone: <Building size={24} />,
      contenu: [
        {
          titre: t.bienvenue.sections.public_services.mairie.titre,
          description: t.bienvenue.sections.public_services.mairie.description,
          details: t.bienvenue.sections.public_services.mairie.details as any,
          contacts: t.bienvenue.sections.public_services.mairie.contacts as any,
        },
        {
          titre: t.bienvenue.sections.public_services.prefecture.titre,
          description: t.bienvenue.sections.public_services.prefecture.description,
          details: t.bienvenue.sections.public_services.prefecture.details as any,
          contacts: t.bienvenue.sections.public_services.prefecture.contacts as any,
        },
        {
          titre: t.bienvenue.sections.public_services.emploi.titre,
          description: t.bienvenue.sections.public_services.emploi.description,
          details: t.bienvenue.sections.public_services.emploi.details as any,
          contacts: t.bienvenue.sections.public_services.emploi.contacts as any,
        },
        {
          titre: t.bienvenue.sections.public_services.autres.titre,
          description: t.bienvenue.sections.public_services.autres.description,
          details: t.bienvenue.sections.public_services.autres.details as any,
          contacts: t.bienvenue.sections.public_services.autres.contacts as any,
        }
      ]
    },
    {
      id: 'loisirs-centres-sociaux',
      titre: t.bienvenue.sections.leisure.titre,
      icone: <GamepadIcon size={24} />,
      contenu: [
        {
          titre: t.bienvenue.sections.leisure.quartier.titre,
          description: t.bienvenue.sections.leisure.quartier.description,
          details: t.bienvenue.sections.leisure.quartier.details as any,
          contacts: t.bienvenue.sections.leisure.quartier.contacts as any,
        },
        {
          titre: t.bienvenue.sections.leisure.loisirs.titre,
          description: t.bienvenue.sections.leisure.loisirs.description,
          details: t.bienvenue.sections.leisure.loisirs.details as any,
          contacts: t.bienvenue.sections.leisure.loisirs.contacts as any,
        },
        {
          titre: t.bienvenue.sections.leisure.ludotheque.titre,
          description: t.bienvenue.sections.leisure.ludotheque.description,
          details: t.bienvenue.sections.leisure.ludotheque.details as any,
          contacts: t.bienvenue.sections.leisure.ludotheque.contacts as any,
        },
        {
          titre: t.bienvenue.sections.leisure.bibliotheques.titre,
          description: t.bienvenue.sections.leisure.bibliotheques.description,
          details: t.bienvenue.sections.leisure.bibliotheques.details as any,
          contacts: t.bienvenue.sections.leisure.bibliotheques.contacts as any,
        },
        {
          titre: t.bienvenue.sections.leisure.asso.titre,
          description: t.bienvenue.sections.leisure.asso.description,
          details: t.bienvenue.sections.leisure.asso.details as any,
          contacts: t.bienvenue.sections.leisure.asso.contacts as any,
        }
      ]
    },
    {
      id: 'sports',
      titre: t.bienvenue.sections.sports.titre,
      icone: <Trophy size={24} />,
      contenu: [
        {
          titre: t.bienvenue.sections.sports.equipements.titre,
          description: t.bienvenue.sections.sports.equipements.description,
          details: t.bienvenue.sections.sports.equipements.details as any,
          contacts: t.bienvenue.sections.sports.equipements.contacts as any,
        },
        {
          titre: t.bienvenue.sections.sports.collectifs.titre,
          description: t.bienvenue.sections.sports.collectifs.description,
          details: t.bienvenue.sections.sports.collectifs.details as any,
          contacts: t.bienvenue.sections.sports.collectifs.contacts as any,
        },
        {
          titre: t.bienvenue.sections.sports.combat.titre,
          description: t.bienvenue.sections.sports.combat.description,
          details: t.bienvenue.sections.sports.combat.details as any,
          contacts: t.bienvenue.sections.sports.combat.contacts as any,
        },
        {
          titre: t.bienvenue.sections.sports.nautiques.titre,
          description: t.bienvenue.sections.sports.nautiques.description,
          details: t.bienvenue.sections.sports.nautiques.details as any,
          contacts: t.bienvenue.sections.sports.nautiques.contacts as any,
        },
        {
          titre: t.bienvenue.sections.sports.tir.titre,
          description: t.bienvenue.sections.sports.tir.description,
          details: t.bienvenue.sections.sports.tir.details as any,
          contacts: t.bienvenue.sections.sports.tir.contacts as any,
        },
        {
          titre: t.bienvenue.sections.sports.raquette.titre,
          description: t.bienvenue.sections.sports.raquette.description,
          details: t.bienvenue.sections.sports.raquette.details as any,
          contacts: t.bienvenue.sections.sports.raquette.contacts as any,
        },
        {
          titre: t.bienvenue.sections.sports.seniors.titre,
          description: t.bienvenue.sections.sports.seniors.description,
          details: t.bienvenue.sections.sports.seniors.details as any,
          contacts: t.bienvenue.sections.sports.seniors.contacts as any,
        },
        {
          titre: t.bienvenue.sections.sports.equestres.titre,
          description: t.bienvenue.sections.sports.equestres.description,
          details: t.bienvenue.sections.sports.equestres.details as any,
          contacts: t.bienvenue.sections.sports.equestres.contacts as any,
        }
      ]
    }
  ];

  // Trouver la section active
  const activeData = sections.find(section => section.id === activeSection);

  // Générer les marqueurs pour la carte interactive
  const getMapMarkers = (contenu: SectionBienvenue['contenu']) => {
    const contacts = contenu.flatMap(item => 
      item.contacts?.filter((contact: any) => contact.adresse) || []
    );
    return geocodeMultipleAddresses(contacts);
  };

  return (
    <Layout>
      <div className="bienvenue-container">
        {/* En-tête de bienvenue */}
        <div className="bienvenue-header">
          <h1 className="bienvenue-title">
            {t.bienvenue.title}
          </h1>
          <p className="bienvenue-subtitle">
            {t.bienvenue.subtitle}
          </p>
        </div>

        {/* Navigation par onglets */}
        <div className="bienvenue-tabs">
          <div className="bienvenue-tab-list">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  setActiveSubTab('tab-0');
                }}
                className={`bienvenue-tab-button ${activeSection === section.id ? 'active' : ''}`}
              >
                {section.icone}
                <span>{section.titre}</span>
              </button>
            ))}
          </div>

          {/* Contenu des onglets */}
          <div className="bienvenue-tab-content">
            {activeData && activeData.contenu.length > 0 && (
              <>
                {/* Carte de la section */}
                <div className="bienvenue-section-map">
                  <div className="bienvenue-map-header">
                    <Map size={24} />
                    <h3>{t.bienvenue.map_location} - {activeData.titre}</h3>
                  </div>
                  <div className="bienvenue-map-container">
                    <InteractiveMap 
                      markers={getMapMarkers(activeData.contenu)}
                      height="300px"
                      className="bienvenue-interactive-map"
                    />
                  </div>
                  <div className="bienvenue-map-legend">
                    <div className="bienvenue-map-legend-header">
                      <span>{t.bienvenue.map_click}</span>
                    </div>
                    <div className="bienvenue-legend-items">
                      {getMapMarkers(activeData.contenu).map((marker, index) => (
                        <button
                          key={index}
                          onClick={() => handleZoomToMarker(marker.id)}
                          className="bienvenue-legend-item bienvenue-legend-button"
                        >
                          <div className="bienvenue-legend-number">{index + 1}</div>
                          <MapPin size={14} className="bienvenue-legend-pin" />
                          <span className="bienvenue-legend-text">{marker.nom}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Contenu détaillé */}
                <div className="bienvenue-content-grid">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeData.contenu.map((item, index) => (
                      <div key={index} className="bienvenue-info-card">
                        <h3 className="bienvenue-card-title">
                          {item.titre}
                        </h3>
                        <p className="bienvenue-card-description">{item.description}</p>

                        {item.contacts && (
                          <div className="bienvenue-contacts-section">
                            
                            {item.contacts.map((contact, contactIndex) => (
                              <div key={contactIndex} className="bienvenue-contact-card">
                                <div className="bienvenue-contact-name">{contact.nom}</div>
                                {contact.telephone && (
                                  <div className="bienvenue-contact-info">
                                    <span>{contact.telephone}</span>
                                  </div>
                                )}
                                {contact.email && (
                                  <div className="bienvenue-contact-info">
                                    <span>{contact.email}</span>
                                  </div>
                                )}
                                {contact.adresse && (
                                  <div className="bienvenue-contact-info">
                                    <MapPin size={14} className="inline mr-1" />
                                    <a 
                                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.adresse + ', Abbeville, France')}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-orange-color hover:text-primary-color underline transition-colors"
                                    >
                                      {contact.adresse}
                                    </a>
                                  </div>
                                )}
                                {contact.horaires && (
                                  <div className="bienvenue-contact-info">
                                    <Clock size={14} className="inline mr-1" />
                                    <span className="bienvenue-horaires">{contact.horaires}</span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Section d'appel à l'action */}
        <div className="bienvenue-cta">
          <h3 className="bienvenue-cta-title">{t.bienvenue.cta.title}</h3>
          <p className="bienvenue-cta-text">
            {t.bienvenue.cta.text}
          </p>
          <div className="bienvenue-cta-buttons">
            <a href="/contact" className="bienvenue-cta-button primary">
              {t.bienvenue.cta.contact}
            </a>
            <a href="/activites" className="bienvenue-cta-button secondary">
              {t.bienvenue.cta.see_activities}
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
