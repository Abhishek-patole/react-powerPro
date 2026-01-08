import React from 'react';
import { MapPin } from 'lucide-react';

interface MapPreviewProps {
  location: string;
  className?: string;
}

export function MapPreview({ location, className = '' }: MapPreviewProps) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-gradient-to-br from-emerald-100 to-emerald-200 dark:from-emerald-900/30 dark:to-emerald-800/30 ${className}`}>
      {/* Mock map background pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-emerald-600 dark:text-emerald-400"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* Location marker */}
      <div className="relative flex items-center justify-center h-full min-h-[120px] p-4">
        <div className="text-center">
          <MapPin className="w-8 h-8 mx-auto mb-2 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs text-gray-700 dark:text-gray-300">{location}</p>
        </div>
      </div>
    </div>
  );
}
