import React from 'react';
import { Calendar, Shield } from 'lucide-react';

interface PolicyBannerProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
}

export default function PolicyBanner({ title, subtitle, lastUpdated }: PolicyBannerProps) {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1595666944516-bbb485958fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600/90 text-white rounded-full mb-6 text-sm">
          <Shield className="w-4 h-4" />
          <span>Legal Information</span>
        </div>
        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl mb-4 leading-tight">
          {title}
        </h1>
        <p className="text-white/90 text-lg sm:text-xl mb-6 max-w-2xl mx-auto">
          {subtitle}
        </p>
        <div className="flex items-center justify-center gap-2 text-white/80 text-sm">
          <Calendar className="w-4 h-4" />
          <span>Last Updated: {lastUpdated}</span>
        </div>
      </div>
    </section>
  );
}
