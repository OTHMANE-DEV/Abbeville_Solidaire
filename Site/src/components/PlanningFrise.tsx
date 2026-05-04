import React from 'react';

interface PlanningFriseProps {
  horaires: Record<string, string>;
  className?: string;
}

const JOURS_SEMAINE = [
  { key: 'lundi', label: 'Lun', fullLabel: 'Lundi' },
  { key: 'mardi', label: 'Mar', fullLabel: 'Mardi' },
  { key: 'mercredi', label: 'Mer', fullLabel: 'Mercredi' },
  { key: 'jeudi', label: 'Jeu', fullLabel: 'Jeudi' },
  { key: 'vendredi', label: 'Ven', fullLabel: 'Vendredi' },
  { key: 'samedi', label: 'Sam', fullLabel: 'Samedi' },
  { key: 'dimanche', label: 'Dim', fullLabel: 'Dimanche' }
];

export default function PlanningFrise({ horaires, className = '' }: PlanningFriseProps) {
  return (
    <div className={`planning-frise ${className}`}>
      <div className="planning-container">
        {JOURS_SEMAINE.map((jour) => {
          const hasActivity = horaires[jour.key];
          return (
            <div
              key={jour.key}
              className={`jour-item ${hasActivity ? 'actif' : 'inactif'}`}
              title={hasActivity ? `${jour.fullLabel}: ${horaires[jour.key]}` : `${jour.fullLabel}: Fermé`}
            >
              <div className="jour-label">{jour.label}</div>
              {hasActivity && (
                <div className="horaire-badge">
                  {horaires[jour.key]}
                </div>
              )}
              <div className={`jour-indicator ${hasActivity ? 'active' : ''}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
