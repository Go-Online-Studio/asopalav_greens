import React, { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothScrollProvider } from './components/SmoothScroll';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';
import { HomeView } from './views/HomeView';
import { VenuesView } from './views/VenuesView';
import { VenueDetailView } from './views/VenueDetailView';
import { GalleryView } from './views/GalleryView';
import { EventCategory } from './data/estateData';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { FloatingActionButtons } from './components/FloatingActionButtons';
import { getWhatsAppUrl, debounce } from './utils/whatsapp';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return path && path !== '' ? path : '/';
    }
    return '/';
  });

  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquirySelectedVenue, setInquirySelectedVenue] = useState<string>('');

  // Global dynamic WhatsApp link updater for .set-url-target elements on resize & load
  useEffect(() => {
    const updateWhatsAppTargets = () => {
      const dynamicUrl = getWhatsAppUrl('Hello Asopalav Greens, I would like to inquire for a wedding celebration.');
      document.querySelectorAll<HTMLAnchorElement>('.set-url-target, a[href*="whatsapp.com"], a[href*="wa.me"]').forEach((el) => {
        // preserve custom text if element already had custom text query param
        const currentHref = el.getAttribute('href') || '';
        let customText: string | undefined;
        try {
          if (currentHref.includes('?')) {
            const parsed = new URL(currentHref, window.location.origin);
            customText = parsed.searchParams.get('text') || undefined;
          }
        } catch (e) {
          // fallback
        }
        el.setAttribute('href', getWhatsAppUrl(customText || 'Hello Asopalav Greens, I would like to inquire for a wedding celebration.'));
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      });
    };

    updateWhatsAppTargets();
    const debouncedUpdate = debounce(updateWhatsAppTargets, 150);

    window.addEventListener('resize', debouncedUpdate);
    window.addEventListener('orientationchange', debouncedUpdate);
    window.addEventListener('load', debouncedUpdate);

    return () => {
      window.removeEventListener('resize', debouncedUpdate);
      window.removeEventListener('orientationchange', debouncedUpdate);
      window.removeEventListener('load', debouncedUpdate);
    };
  }, [currentPath]);

  // Handle browser back/forward history navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.scrollTo({ top: 0, behavior: 'auto' });
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }
  };

  const handleOpenInquiry = (venueName?: string) => {
    if (venueName) {
      setInquirySelectedVenue(venueName);
    } else {
      setInquirySelectedVenue('The Banquet (9,000 Sq. Ft.)');
    }
    setInquiryModalOpen(true);
  };

  // Route matching logic
  const renderCurrentView = () => {
    const [basePath, queryString = ''] = currentPath.split('?');

    if (basePath.startsWith('/venues/')) {
      const slug = basePath.replace('/venues/', '').replace(/\/$/, '');
      return (
        <VenueDetailView
          slug={slug}
          onNavigate={handleNavigate}
          onOpenInquiry={handleOpenInquiry}
        />
      );
    }

    if (basePath === '/venues' || basePath === '/venues/') {
      return (
        <VenuesView
          onNavigate={handleNavigate}
          onSelectVenue={(slug) => handleNavigate(`/venues/${slug}`)}
          onOpenInquiry={handleOpenInquiry}
        />
      );
    }

    if (basePath === '/gallery' || basePath === '/gallery/') {
      const categoryParam = new URLSearchParams(queryString).get('category') as EventCategory | null;
      return (
        <GalleryView
          onOpenInquiry={handleOpenInquiry}
          initialFilter={categoryParam || 'all'}
        />
      );
    }

    if (basePath === '/about' || basePath === '/about/') {
      return <AboutView onNavigate={handleNavigate} onOpenInquiry={handleOpenInquiry} />;
    }

    if (basePath === '/contact' || basePath === '/contact/') {
      return <ContactView onOpenInquiry={handleOpenInquiry} />;
    }

    // Default to HomeView
    return (
      <HomeView
        onNavigate={handleNavigate}
        onOpenInquiry={handleOpenInquiry}
      />
    );
  };

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2A1C16] font-sans selection:bg-[#721B24] selection:text-[#FAF7F2]">
        <Header
          currentPath={currentPath}
          onNavigate={handleNavigate}
          onOpenInquiry={() => handleOpenInquiry()}
        />

        <main className="flex-1 w-full">
          {renderCurrentView()}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenInquiry={() => handleOpenInquiry()}
        />

        <InquiryModal
          isOpen={inquiryModalOpen}
          onClose={() => setInquiryModalOpen(false)}
          preselectedVenue={inquirySelectedVenue}
        />

        {/* Global Floating Action Buttons (Phone call & Dynamic WhatsApp) */}
        <FloatingActionButtons />
      </div>
    </SmoothScrollProvider>
  );
}
