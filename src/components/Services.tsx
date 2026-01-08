import React, { useRef } from 'react';
import { Wrench, Headphones, Shield, Gauge, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export default function Services() {
  const { t } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      id: 1,
      icon: Wrench,
      title: t('servicesComponent.installation.title'),
      description: t('servicesComponent.installation.description')
    },
    {
      id: 2,
      icon: Headphones,
      title: t('servicesComponent.support.title'),
      description: t('servicesComponent.support.description')
    },
    {
      id: 3,
      icon: Gauge,
      title: t('servicesComponent.maintenance.title'),
      description: t('servicesComponent.maintenance.description')
    },
    {
      id: 4,
      icon: Shield,
      title: t('servicesComponent.warranty.title'),
      description: t('servicesComponent.warranty.description')
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">{t('servicesComponent.title')}</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            {t('servicesComponent.subtitle')}
          </p>
        </div>

        {/* Continuous Auto-Scrolling Carousel */}
        <div className="mb-12">
          <style>{`
            @keyframes marquee-services {\n              0% {
                transform: translateX(0%);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            
            .marquee-services-track {
              display: flex;
              width: max-content;
              animation: marquee-services 30s linear infinite;
              will-change: transform;
            }
            
            .marquee-services-track:hover {
              animation-play-state: paused;
            }
            
            @media (prefers-reduced-motion: reduce) {
              .marquee-services-track {
                animation: none !important;
              }
            }
          `}</style>
          
          <div className="overflow-hidden py-2">
            <div className="marquee-services-track gap-8">
              {/* First set of cards */}
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={`set1-${service.id}`}
                    className="min-w-[300px] bg-white dark:bg-gray-700 rounded-xl p-8 text-center hover:shadow-xl transition-all flex-shrink-0 border-2 border-gray-200 dark:border-gray-600 hover:border-emerald-600 dark:hover:border-emerald-500 hover:-translate-y-1"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
                      <Icon className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-xl mb-3 font-bold">{service.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                );
              })}
              {/* Second set of cards for seamless loop */}
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={`set2-${service.id}`}
                    className="min-w-[300px] bg-white dark:bg-gray-700 rounded-xl p-8 text-center hover:shadow-xl transition-all flex-shrink-0 border-2 border-gray-200 dark:border-gray-600 hover:border-emerald-600 dark:hover:border-emerald-500 hover:-translate-y-1"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full mb-4">
                      <Icon className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-xl mb-3">{service.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
