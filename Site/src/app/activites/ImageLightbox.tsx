'use client';

import { useTranslation } from '@/lib/i18n-context';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface ImageLightboxProps {
  image: string;
  isOpen: boolean;
  onClose: () => void;
  alt?: string;
}

export default function ImageLightbox({ 
  image, 
  isOpen, 
  onClose, 
  alt = "Image" 
}: ImageLightboxProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Ensure component is mounted before rendering portal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset loading when lightbox opens
  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen || !mounted) return null;

  const lightboxContent = (
    <div 
      className="simple-lightbox-overlay"
      onClick={handleBackdropClick}
    >
      <div className="simple-lightbox-container">
        {/* Close button */}
        <button 
          onClick={onClose} 
          className="simple-close-btn"
          title="Fermer (Échap)"
        >
          <X size={24} />
        </button>

        {/* Image container */}
        <div className="simple-lightbox-image-container">
          {/* Loading indicator */}
          {isLoading && (
            <div className="simple-loading-indicator">
              <div className="simple-spinner"></div>
            </div>
          )}

          {/* Main image */}
          <img
            src={image}
            alt={alt}
            className="simple-lightbox-image"
            style={{
              opacity: isLoading ? 0 : 1
            }}
            onLoad={handleImageLoad}
            onError={handleImageLoad}
          />
        </div>
      </div>
    </div>
  );

  // Render the lightbox directly to the body using a portal
  return createPortal(lightboxContent, document.body);
}