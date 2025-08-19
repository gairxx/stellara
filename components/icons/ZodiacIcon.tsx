
import React from 'react';
import { ZodiacSign } from '../../types';

interface ZodiacIconProps {
  sign: ZodiacSign;
  className?: string;
}

const ZodiacIcon: React.FC<ZodiacIconProps> = ({ sign, className = 'w-6 h-6' }) => {
  const icons: Record<ZodiacSign, React.ReactNode> = {
    [ZodiacSign.Aries]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5V2" />
        <path d="M17 12H7" />
        <path d="M17 12a5 5 0 00-5-5H7a5 5 0 000 10h5a5 5 0 015-5z" />
      </svg>
    ),
    [ZodiacSign.Taurus]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5V2" />
        <path d="M17 12a5 5 0 00-5-5H7a5 5 0 000 10h5a5 5 0 005-5z" />
        <path d="M12 12m-5 0a5 5 0 1010 0 5 5 0 10-10 0" />
      </svg>
    ),
    [ZodiacSign.Gemini]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3v18" />
        <path d="M18 3v18" />
        <path d="M3 6h18" />
        <path d="M3 18h18" />
      </svg>
    ),
    [ZodiacSign.Cancer]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 9a6 6 0 016 6v0a6 6 0 01-6 6" />
        <path d="M18 9a6 6 0 00-6 6v0a6 6 0 006 6" />
      </svg>
    ),
    [ZodiacSign.Leo]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        <path d="M12 12v7" />
        <path d="M15 19H9" />
      </svg>
    ),
    [ZodiacSign.Virgo]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4v16" />
        <path d="M8 4v16" />
        <path d="M12 4v16" />
        <path d="M16 4v16" />
        <path d="M20 4v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V4" />
      </svg>
    ),
    [ZodiacSign.Libra]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18" />
        <path d="M6 16h12" />
        <path d="M4 8h16" />
      </svg>
    ),
    [ZodiacSign.Scorpio]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4v12" />
        <path d="M8 4v12" />
        <path d="M12 4v12" />
        <path d="M16 4l4 4" />
        <path d="M20 4l-4 4" />
      </svg>
    ),
    [ZodiacSign.Sagittarius]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 19 14-14" />
        <path d="M13 5h6v6" />
        <path d="M5 12H3" />
        <path d="M12 19v-2" />
      </svg>
    ),
    [ZodiacSign.Capricorn]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4v12" />
        <path d="M4 16a4 4 0 004 4h4" />
        <path d="M12 20a4 4 0 004-4v-4a4 4 0 00-4-4H4" />
      </svg>
    ),
    [ZodiacSign.Aquarius]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 12 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" />
        <path d="m3 17 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" />
      </svg>
    ),
    [ZodiacSign.Pisces]: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 3a4 4 0 00-4 4v10a4 4 0 004 4" />
        <path d="M19 3a4 4 0 014 4v10a4 4 0 01-4 4" />
        <path d="M12 5v14" />
      </svg>
    ),
  };

  return icons[sign] || null;
};

export default ZodiacIcon;
