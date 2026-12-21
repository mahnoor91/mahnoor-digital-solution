import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark';
  showText?: boolean;
  showTagline?: boolean;
  className?: string;
}

const dimensions = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11 sm:h-12 sm:w-12',
  lg: 'h-14 w-14',
  xl: 'h-20 w-20',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  variant = 'light',
  showText = true,
  showTagline = true,
  className = '',
}) => {
  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/mds-logo.webp"
        alt="MDS — Mahnoor Digital Solution logo"
        className={`${dimensions[size]} shrink-0 rounded-lg object-cover ring-1 ring-white/15`}
        width={80}
        height={80}
      />
      {showText && (
        <div className="flex flex-col text-left">
          <span className={`text-sm sm:text-base lg:text-lg font-bold tracking-tight leading-tight ${isLight ? 'text-white' : 'text-slate-950'}`}>
            Mahnoor Digital Solution
          </span>
          {showTagline && (
            <span className={`mt-0.5 text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase ${isLight ? 'text-blue-300' : 'text-blue-700'}`}>
              Web Design • Creative • Digital Solutions
            </span>
          )}
        </div>
      )}
    </div>
  );
};
