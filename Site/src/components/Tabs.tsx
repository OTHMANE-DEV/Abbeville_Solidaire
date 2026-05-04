'use client';

import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultActiveTab?: string;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export default function Tabs({ 
  tabs, 
  defaultActiveTab, 
  className = '', 
  variant = 'primary' 
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id);

  const containerClass = variant === 'secondary' ? 'sub-tabs-container' : 'tabs-container';

  return (
    <div className={`${containerClass} ${className}`}>
      {/* Navigation des onglets */}
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`${
              activeTab === tab.id
                ? 'border-primary-color text-primary-color bg-primary-light'
                : 'border-transparent text-text-muted hover:text-primary-color hover:border-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenu de l'onglet actif */}
      <div className={variant === 'secondary' ? 'sub-tab-content' : 'tab-content'}>
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
}

// Composant Tab pour structurer le contenu
export function Tab({ children }: { children: React.ReactNode }) {
  return <div className="tab-pane">{children}</div>;
}
