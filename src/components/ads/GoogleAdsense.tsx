'use client';

import { useEffect } from 'react';

interface GoogleAdsenseProps {
  adSlot: string;
  adFormat?: 'auto' | 'fluid' | 'rectangle' | 'vertical' | 'horizontal';
  fullWidthResponsive?: boolean;
  style?: React.CSSProperties;
}

export function GoogleAdsense({
  adSlot,
  adFormat = 'auto',
  fullWidthResponsive = true,
  style = { display: 'block' },
}: GoogleAdsenseProps) {
  const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (typeof window !== 'undefined' && adClient) {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense error:', err);
      }
    }
  }, [adClient]);

  if (!adClient) {
    return null; // Don't render if AdSense is not configured
  }

  return (
    <ins
      className="adsbygoogle"
      style={style}
      data-ad-client={adClient}
      data-ad-slot={adSlot}
      data-ad-format={adFormat}
      data-full-width-responsive={fullWidthResponsive.toString()}
    />
  );
}

// Pre-configured ad components for different placements
export function AdBanner() {
  return (
    <div className="my-8">
      <GoogleAdsense
        adSlot="1234567890"
        adFormat="horizontal"
        style={{ display: 'block', minHeight: '90px' }}
      />
    </div>
  );
}

export function AdSidebar() {
  return (
    <div className="my-4">
      <GoogleAdsense
        adSlot="0987654321"
        adFormat="vertical"
        style={{ display: 'block', minHeight: '600px' }}
      />
    </div>
  );
}

export function AdInArticle() {
  return (
    <div className="my-6">
      <GoogleAdsense
        adSlot="1122334455"
        adFormat="fluid"
        style={{ display: 'block', textAlign: 'center' }}
      />
    </div>
  );
}
