import React from 'react';
import { Zap, Settings, Award, TrendingUp, ChevronRight, Battery, Power, ChevronLeft } from 'lucide-react';

const generatorRanges = [
  {
    id: 1,
    capacity: '5 kVA',
    title: '5 kVA Generator',
    tag: 'Entry Series',
    description: 'Suitable for homes, small shops, and basic power backup needs.',
    icon: Zap,
    gradient: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1738918921961-72d2f3f6509e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5lcmF0b3IlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY1NjM0MDMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    detailPage: 'generator-5kva'
  },
  {
    id: 2,
    capacity: '30 kVA',
    title: '30 kVA Generator',
    tag: 'Mid-Range Series',
    description: 'Reliable solution for clinics, retail stores, and small industries.',
    icon: Settings,
    gradient: 'from-emerald-500 to-teal-500',
    image: 'https://images.unsplash.com/photo-1658260867231-535a1f7c98b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGdlbmVyYXRvciUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzY1NjM0MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    detailPage: 'generator-30kva'
  },
  {
    id: 3,
    capacity: '65 kVA',
    title: '65 kVA Generator',
    tag: 'Commercial Series',
    description: 'Ideal for offices, restaurants, and medium commercial usage.',
    icon: Award,
    gradient: 'from-amber-500 to-orange-500',
    image: 'https://images.unsplash.com/photo-1705051278299-7e64ba21437a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWVzZWwlMjBnZW5lcmF0b3J8ZW58MXx8fHwxNzY1NjM0MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    detailPage: 'generator-65kva'
  },
  {
    id: 4,
    capacity: '125 kVA',
    title: '125 kVA Generator',
    tag: 'Industrial Series',
    description: 'Designed for factories and continuous power applications.',
    icon: TrendingUp,
    gradient: 'from-purple-500 to-pink-500',
    image: 'https://images.unsplash.com/photo-1758873263491-f3969d8c6fda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwZ2VuZXJhdG9yfGVufDF8fHx8MTc2NTYzNDAzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    detailPage: 'generator-125kva'
  },
  {
    id: 5,
    capacity: '250 kVA',
    title: '250 kVA Generator',
    tag: 'Heavy Industrial Series',
    description: 'High-capacity generator for hospitals and large facilities.',
    icon: Battery,
    gradient: 'from-red-500 to-rose-500',
    image: 'https://images.unsplash.com/photo-1738918922725-d70c666ddccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwcG93ZXIlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY1NjEyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    detailPage: 'generator-250kva'
  },
  {
    id: 6,
    capacity: '300 kVA',
    title: '300 kVA Generator',
    tag: 'Enterprise Series',
    description: 'Maximum power output for critical and large-scale operations.',
    icon: Power,
    gradient: 'from-indigo-500 to-purple-500',
    image: 'https://images.unsplash.com/photo-1738918921961-72d2f3f6509e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWF2eSUyMG1hY2hpbmVyeSUyMGdlbmVyYXRvcnxlbnwxfHx8fDE3NjU2MzQwMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    detailPage: 'generator-300kva'
  }
];

interface GeneratorRangeProps {
  onNavigate?: (page: string) => void;
}

export default function GeneratorRange({ onNavigate }: GeneratorRangeProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const cardWidth = 384; // w-96 = 384px
    const gap = 32; // gap-8 = 32px
    const scrollAmount = cardWidth + gap;

    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setCurrentIndex(Math.max(0, currentIndex - 1));
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setCurrentIndex(Math.min(generatorRanges.length - 1, currentIndex + 1));
    }
  };

  const scrollToIndex = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const cardWidth = 384;
    const gap = 32;
    const scrollAmount = (cardWidth + gap) * index;
    
    container.scrollTo({ left: scrollAmount, behavior: 'smooth' });
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 dark:text-white mb-4 font-bold">Generator Range</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Discover reliable power solutions for every application
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Left Navigation Button */}
          <button
            onClick={() => scroll('left')}
            disabled={currentIndex === 0}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white dark:bg-gray-700 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 -ml-6
              ${currentIndex === 0 ? 'opacity-0 cursor-not-allowed pointer-events-none' : 'opacity-100 hover:bg-gray-100 dark:hover:bg-gray-600'}
            `}
            aria-label="Previous generators"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </button>

          {/* Scrollable Container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex gap-8 pb-4">
              {generatorRanges.map((generator) => {
                const Icon = generator.icon;
                
                return (
                  <div
                    key={generator.id}
                    className="flex-shrink-0 w-96 bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col group"
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden h-64">
                      <img
                        src={generator.image}
                        alt={generator.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {/* Gradient Overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${generator.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                      
                      {/* Capacity Badge */}
                      <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-4 py-2 rounded-full">
                        <span className="text-gray-900 dark:text-white">{generator.capacity}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 flex flex-col flex-grow">
                      {/* Icon and Tag */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${generator.gradient} flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{generator.tag}</span>
                      </div>

                      <h3 className="text-gray-900 dark:text-white mb-3 text-2xl font-bold">
                        {generator.title}
                      </h3>
                      
                      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed flex-grow">
                        {generator.description}
                      </p>

                      {/* Explore Link */}
                      <button
                        className="inline-flex items-center gap-2 text-cyan-500 dark:text-cyan-400 hover:gap-3 transition-all group/link self-start"
                        onClick={() => {
                          onNavigate && onNavigate(generator.detailPage);
                        }}
                      >
                        <span>Explore Technology</span>
                        <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Navigation Button */}
          <button
            onClick={() => scroll('right')}
            disabled={currentIndex === generatorRanges.length - 1}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white dark:bg-gray-700 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 -mr-6
              ${currentIndex === generatorRanges.length - 1 ? 'opacity-0 cursor-not-allowed pointer-events-none' : 'opacity-100 hover:bg-gray-100 dark:hover:bg-gray-600'}
            `}
            aria-label="Next generators"
          >
            <ChevronRight className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {generatorRanges.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-gray-700 dark:bg-gray-300'
                  : 'w-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
              }`}
              aria-label={`Go to generator ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}