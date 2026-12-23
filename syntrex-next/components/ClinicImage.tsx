'use client';

import { useState } from 'react';
import { Microscope } from './Icons';

interface ClinicImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function ClinicImage({ src, alt, caption, className = '' }: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-200 text-slate-600 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Microscope className="w-8 h-8 text-blue-700 mb-3" strokeWidth={1.5} />
        <p className="text-sm font-medium text-slate-800 max-w-xs">{alt}</p>
        {caption ? <p className="text-xs text-slate-500 mt-1">{caption}</p> : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${className}`}
    />
  );
}
