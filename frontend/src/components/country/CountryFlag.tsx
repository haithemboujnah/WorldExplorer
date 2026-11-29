import { useState } from 'react';

interface Props {
  flagImageUrl?: string;
  flagEmoji?: string;
  countryName?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZES = {
  xs: 'w-6 h-4',
  sm: 'w-10 h-7',
  md: 'w-16 h-11',
  lg: 'w-24 h-16',
  xl: 'w-40 h-28',
};

export default function CountryFlag({
  flagImageUrl,
  flagEmoji = '🌍',
  countryName = 'Pays',
  size = 'md',
  className = '',
}: Props) {
  const [imgError, setImgError] = useState(false);

  // Si pas d'image ou erreur → fallback emoji
  if (!flagImageUrl || imgError) {
    return (
      <div
        className={`${SIZES[size]} flex items-center justify-center bg-slate-800 rounded ${className}`}
        title={countryName}
      >
        <span className="emoji text-2xl">{flagEmoji}</span>
      </div>
    );
  }

  return (
    <img
      src={flagImageUrl}
      alt={`Drapeau ${countryName}`}
      className={`${SIZES[size]} object-cover rounded shadow-md border border-slate-700 ${className}`}
      onError={() => setImgError(true)}
      loading="lazy"
    />
  );
}