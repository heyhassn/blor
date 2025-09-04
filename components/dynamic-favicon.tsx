'use client';

import { useEffect } from 'react';

const faviconImages = [
  '/favicon/arctic-aurora-gradient-avatar.png',
  '/favicon/forest-dream-gradient-avatar.png',
  '/favicon/peach-fuzz-gradient-avatar.png',
  '/favicon/random-gradient-gradient-avatar.png',
  '/favicon/soft-tri-color-gradient-avatar (1).png',
  '/favicon/soft-tri-color-gradient-avatar (3).png',
  '/favicon/tropical-sunset-gradient-avatar.png'
];

export default function DynamicFavicon() {
  useEffect(() => {
    // Get a random favicon on each page load/refresh
    const randomIndex = Math.floor(Math.random() * faviconImages.length);
    const selectedFavicon = faviconImages[randomIndex];
    
    // Update the favicon
    const updateFavicon = (href: string) => {
      // Remove existing favicon links
      const existingLinks = document.querySelectorAll('link[rel*="icon"]');
      existingLinks.forEach(link => link.remove());
      
      // Add new favicon link
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/png';
      link.href = href;
      document.head.appendChild(link);
    };
    
    updateFavicon(selectedFavicon);
  }, []);

  return null; // This component doesn't render anything
}
