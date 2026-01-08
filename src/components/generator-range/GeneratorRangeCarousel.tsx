import React, { useState, useRef, useEffect } from 'react';
import { Zap, Settings, Award, TrendingUp, ChevronLeft, ChevronRight, Battery, Power, Filter, X, ChevronDown, Home, Building2, Factory, Heart, ShoppingBag } from 'lucide-react';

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

interface GeneratorRangeCarouselProps {
  onNavigate?: (page: string) => void;
}

export default function GeneratorRangeCarousel({ onNavigate }: GeneratorRangeCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [showFilters, setShowFilters] = useState(true);
  
  // Filter states
  const [selectedApplication, setSelectedApplication] = useState<string[]>([]);

  // Collapsible filter states
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);

  // Filter options
  const applicationOptions = ['Residential', 'Commercial', 'Industrial', 'Healthcare', 'Retail'];

  // Application icon mapping
  const applicationIcons: Record<string, any> = {
    'Residential': Home,
    'Commercial': Building2,
    'Industrial': Factory,
    'Healthcare': Heart,
    'Retail': ShoppingBag
  };

  // Filter generators based on selections
  const filteredGenerators = generatorRanges.filter(generator => {
    // Application filter (basic matching based on description keywords)
    if (selectedApplication.length > 0) {
      const description = generator.description.toLowerCase();
      const matchesApplication = selectedApplication.some(app => {
        if (app === 'Residential') return description.includes('home') || description.includes('residential');
        if (app === 'Commercial') return description.includes('commercial') || description.includes('office') || description.includes('restaurant');
        if (app === 'Industrial') return description.includes('industrial') || description.includes('factories');
        if (app === 'Healthcare') return description.includes('hospital') || description.includes('clinic');
        if (app === 'Retail') return description.includes('retail') || description.includes('shop');
        return false;
      });
      if (!matchesApplication) return false;
    }

    return true;
  });

  const toggleFilter = (filterType: 'application', value: string) => {
    if (filterType === 'application') {
      setSelectedApplication(prev => 
        prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]
      );
    }
  };

  const clearAllFilters = () => {
    setSelectedApplication([]);
  };

  const hasActiveFilters = selectedApplication.length > 0;

  // Carousel scroll functions
  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollByCards = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.scrollWidth / filteredGenerators.length;
      const scrollAmount = cardWidth * 1; // Scroll by 1 card
      const targetScroll = direction === 'left' 
        ? container.scrollLeft - scrollAmount 
        : container.scrollLeft + scrollAmount;
      
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      updateScrollButtons();
      container.addEventListener('scroll', updateScrollButtons);
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, [filteredGenerators]);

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

        {/* Main Content - Filter + Grid */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start">
          {/* Filter Section */}
          <div className={`transition-all duration-300 ${showFilters ? 'w-full lg:w-80' : 'w-0'} lg:flex-shrink-0`}>
            {showFilters && (
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 lg:sticky lg:top-4">
                {/* Filter Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Filter className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="text-gray-900 dark:text-white">Filters</h3>
                  </div>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Clear All Button */}
                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="w-full mb-4 text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                  >
                    Clear All Filters
                  </button>
                )}

                {/* Application Filter - Collapsible */}
                <div className="mb-4">
                  <button
                    onClick={() => setIsApplicationOpen(!isApplicationOpen)}
                    className="w-full flex items-center justify-between text-gray-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm">Application</h4>
                      {selectedApplication.length > 0 && (
                        <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs px-2 py-0.5 rounded-full">
                          {selectedApplication.length}
                        </span>
                      )}
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isApplicationOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isApplicationOpen && (
                    <div className="mt-3 space-y-2 pl-2">
                      {applicationOptions.map(option => {
                        const AppIcon = applicationIcons[option];
                        return (
                          <label key={option} className="flex items-center gap-2 cursor-pointer group">
                            <input
                              type="checkbox"
                              checked={selectedApplication.includes(option)}
                              onChange={() => toggleFilter('application', option)}
                              className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 dark:border-gray-600 dark:bg-gray-800"
                            />
                            <AppIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200">
                              {option}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Results Count */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Showing <span className="text-emerald-600 dark:text-emerald-400">{filteredGenerators.length}</span> of {generatorRanges.length} generators
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Toggle Filter Button (Mobile) */}
          {!showFilters && (
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden fixed bottom-6 left-6 z-50 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-4 shadow-lg transition-all"
            >
              <Filter className="w-5 h-5" />
            </button>
          )}

          {/* Grid Container */}
          <div className="flex-1 w-full min-w-0">
            {filteredGenerators.length > 0 ? (
              <div className="relative">
                {/* Carousel Navigation Buttons (Mobile Only) */}
                {canScrollLeft && (
                  <button
                    onClick={() => scrollByCards('left')}
                    className="md:hidden absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-full p-3 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}
                {canScrollRight && (
                  <button
                    onClick={() => scrollByCards('right')}
                    className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-full p-3 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}

                {/* Mobile: Horizontal Carousel | Desktop: Grid */}
                <div 
                  ref={scrollContainerRef}
                  className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  <div className="flex md:contents gap-6 md:gap-0">
                    {filteredGenerators.map((generator) => {
                      const Icon = generator.icon;
                      
                      return (
                        <div
                          key={generator.id}
                          className="flex-shrink-0 w-full md:w-auto snap-start bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col group"
                        >
                          {/* Image */}
                          <div className="relative overflow-hidden h-56">
                            <img
                              src={generator.image}
                              alt={generator.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            {/* Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${generator.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
                            
                            {/* Capacity Badge */}
                            <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                              <span className="text-sm text-gray-900 dark:text-white">{generator.capacity}</span>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6 flex flex-col flex-grow">
                            {/* Icon and Tag */}
                            <div className="flex items-center gap-2 mb-3">
                              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${generator.gradient} flex items-center justify-center`}>
                                <Icon className="w-4 h-4 text-white" />
                              </div>
                              <span className="text-xs text-gray-500 dark:text-gray-400">{generator.tag}</span>
                            </div>

                            <h3 className="text-gray-900 dark:text-white mb-2 font-bold">
                              {generator.title}
                            </h3>
                            
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed flex-grow">
                              {generator.description}
                            </p>

                            {/* Explore Link */}
                            <button
                              className="inline-flex items-center gap-2 text-cyan-500 dark:text-cyan-400 hover:gap-3 transition-all group/link self-start text-sm"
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
              </div>
            ) : (
              // No Results Message
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full mb-4">
                  <Filter className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                </div>
                <h3 className="text-gray-900 dark:text-white text-xl mb-2">No generators found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Try adjusting your filters to see more results
                </p>
                <button
                  onClick={clearAllFilters}
                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}