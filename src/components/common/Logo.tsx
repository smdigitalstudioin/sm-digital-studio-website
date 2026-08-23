import React, { useState, useEffect } from 'react';
import { useSite } from '../../context/SiteContext';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  showText?: boolean;
  className?: string;
  variant?: 'light' | 'dark' | 'auto';
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = true,
  showText = true,
  className = '',
  variant = 'auto',
}) => {
  const { siteSettings } = useSite();
  const [imageError, setImageError] = useState(false);

  const sizeMap = {
    sm: { img: 'w-7 h-7', text: 'text-sm font-extrabold', sub: 'text-[8px]' },
    md: { img: 'w-9 h-9', text: 'text-base font-extrabold', sub: 'text-[9px]' },
    lg: { img: 'w-12 h-12', text: 'text-xl sm:text-2xl font-extrabold', sub: 'text-[10px]' },
    xl: { img: 'w-16 h-16', text: 'text-2xl sm:text-3xl font-extrabold', sub: 'text-xs' },
  };

  const currentSize = sizeMap[size];
  const rawLogo = siteSettings.logoUrl;
  const versionParam = siteSettings.updatedAt ? `?v=${encodeURIComponent(siteSettings.updatedAt)}` : '';
  const logoSrc = rawLogo ? (rawLogo.includes('?') ? rawLogo : `${rawLogo}${versionParam}`) : '';

  useEffect(() => {
    setImageError(false);
  }, [siteSettings.logoUrl, siteSettings.updatedAt]);

  const textColor =
    variant === 'light'
      ? 'text-slate-900'
      : variant === 'dark'
      ? 'text-white'
      : 'text-slate-900 dark:text-white';

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Emblem Badge */}
      <div className="relative group shrink-0">
        <div className={`relative ${currentSize.img} rounded-xl overflow-hidden bg-slate-900 flex items-center justify-center shadow-md shadow-blue-500/10`}>
          {logoSrc && !imageError ? (
            <img
              src={logoSrc}
              alt={siteSettings.siteName || 'SM DIGITAL STUDIO'}
              className="w-full h-full object-cover rounded-xl"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center font-black tracking-tight text-white text-xs">
              <span className="text-blue-500">S</span>
              <span className="text-white">M</span>
            </div>
          )}
        </div>
      </div>

      {/* Brand Typography & Tagline */}
      {showText && (
        <div className="flex flex-col min-w-0">
          <div className={`tracking-tight font-heading leading-tight ${currentSize.text} ${textColor}`}>
            <span>{siteSettings.siteName || 'SM DIGITAL STUDIO'}</span>
          </div>

          {showTagline && (
            <div className={`flex items-center gap-1 font-bold tracking-widest uppercase ${currentSize.sub} mt-0.5`}>
              {siteSettings.tagline ? (
                <span className="text-blue-600 truncate">{siteSettings.tagline}</span>
              ) : (
                <>
                  <span className="text-blue-600">DESIGN</span>
                  <span className="text-slate-400 text-[7px]">•</span>
                  <span className="text-sky-500">DEVELOP</span>
                  <span className="text-slate-400 text-[7px]">•</span>
                  <span className="text-blue-700">ANALYZE</span>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
