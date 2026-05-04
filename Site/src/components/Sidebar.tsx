'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useTranslation } from '../lib/i18n-context';
import LanguageSwitcher from './LanguageSwitcher';

const Sidebar: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();

  // Détecter la taille d'écran pour correspondre à nos breakpoints CSS
  useEffect(() => {
    const checkScreenSize = () => {
      setIsLargeScreen(window.innerWidth >= 1025);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Fermer la sidebar automatiquement sur grand écran
  useEffect(() => {
    if (isLargeScreen) {
      setSidebarOpen(false);
    }
  }, [isLargeScreen]);

  // Navigation: translated labels
  const navigation = [
    { name: t.nav.about, href: '/qui-sommes-nous', current: pathname === '/qui-sommes-nous' },
    { name: t.nav.activities, href: '/activites', current: pathname === '/activites' },
    { name: t.nav.welcome, href: '/bienvenue', current: pathname === '/bienvenue' },
    { name: t.nav.resources, href: '/ressources', current: pathname === '/ressources' },
    { name: t.nav.partners, href: '/partenaires', current: pathname === '/partenaires' },
  ];

  return (
    <>
        {/* Mobile menu button - improved style */}
        {!sidebarOpen && (
          <button
            type="button"
            className="sidebar-mobile-toggle"
            aria-label={t.nav.openMenu}
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={28} />
          </button>
        )}

        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          {/* Close button for mobile, only when sidebar is open and on mobile */}
          {sidebarOpen && (
            <button
              type="button"
              className="sidebar-close-btn"
              aria-label={t.nav.closeMenu}
              onClick={() => setSidebarOpen(false)}
              style={{ display: 'block' }}
            >
              <X size={28} />
            </button>
          )}
        {/* Logo Home Button - just the logo */}
        <div className="sidebar-logo-home">
          <Link href="/" onClick={() => setSidebarOpen(false)}>
            <Image
              src="/images/logo.png"
              alt="Abbeville Solidaire"
              width={160}
              height={160}
              priority
            />
          </Link>
        </div>

        {/* Language switcher - en haut pour que l'utilisateur choisisse sa langue en premier */}
        <LanguageSwitcher />

        {/* Navigation */}
        <nav className="mb-4">
          <ul>
            {navigation.map((item, idx) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`sidebar-nav-btn${item.current ? ' active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Boutons d'action en bas */}
        <div className="sidebar-footer">
          <div className="sidebar-actions">
            <Link
              href="/contact"
              className="sidebar-action-btn"
              onClick={() => setSidebarOpen(false)}
            >
              {t.nav.contact}
            </Link>
            <Link
              href="/adhesion"
              className="sidebar-action-btn"
              onClick={() => setSidebarOpen(false)}
            >
              {t.nav.membership}
            </Link>
          </div>
          <p className="sidebar-copyright">&copy; {new Date().getFullYear()} {t.common.copyright}</p>
        </div>
      </aside>

      {/* Overlay pour mobile */}
      {sidebarOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
