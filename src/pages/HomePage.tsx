import React, { useEffect } from 'react';
import { Hero } from '../components/home/Hero';
import { CategorySection } from '../components/home/CategorySection';
import { PopularTools } from '../components/home/PopularTools';
import { TrustSection } from '../components/home/TrustSection';
import { AdBanner } from '../components/common/AdBanner';
import { CategoryDefinition, ToolDefinition } from '../types/tool';
import { updatePageMeta, getBaseUrl } from '../utils/seoHelpers';
import { analytics } from '../services/analytics';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenSearch,
}) => {
  useEffect(() => {
    const base = getBaseUrl();
    updatePageMeta({
      title: 'QuickVero — Free Sound Extractor, PDF Tools & Image Compressor',
      description: 'Extract audio from video, compress PDF to 100KB/500KB, and reduce image size online for free with QuickVero. privacy-focused in-browser utilities with local browser processing.',
      canonicalUrl: `${base}/`,
      keywords: [
        'sound extractor',
        'audio extractor',
        'extract audio from video',
        'image compressor 20kb',
        'compress signature to 10kb',
        'pdf compressor 100kb',
        'compress pdf to 500kb',
        'mp4 to mp3',
        'free file tools',
        'quickvero',
      ],
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'QuickVero',
        'url': `${base}/`,
        'description': 'Free Sound Extractor, PDF Tools & Image Compressor online in browser.',
        'potentialAction': {
          '@type': 'SearchAction',
          'target': `${base}/tools?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      }
    });

    analytics.trackPageView('/', 'QuickVero - Homepage');
  }, []);

  const handleSelectTool = (tool: ToolDefinition) => {
    onNavigate(tool.route);
  };

  const handleSelectCategory = (cat: CategoryDefinition) => {
    onNavigate(cat.route);
  };

  const handleQuickQuery = (query: string) => {
    onNavigate(`/tools?q=${encodeURIComponent(query)}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero
        onSearchClick={onOpenSearch}
        onExploreTools={() => onNavigate('/tools')}
        onPopularTools={() => {
          const el = document.getElementById('popular-tools');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onQuickQuery={handleQuickQuery}
        onOpenQrMenu={() => onNavigate('/tools/qr-menu-maker')}
      />

      {/* Popular Tools Section */}
      <PopularTools
        onSelectTool={handleSelectTool}
      />

      {/* Reserved Monetization Placement */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <AdBanner format="leaderboard" />
      </div>

      {/* Category Section */}
      <CategorySection onSelectCategory={handleSelectCategory} />

      {/* Why QuickVero Trust Section */}
      <TrustSection />
    </div>
  );
};
