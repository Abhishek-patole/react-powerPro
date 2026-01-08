import React from 'react';
import { Home, Building2, Factory, Hospital, Store, Truck, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const useCases = [
  {
    id: 1,
    icon: Home,
    title: 'Residential',
    subtitle: 'Homes & Apartments',
    description: 'Keep your home powered during outages. Perfect for essential appliances, lighting, and climate control.',
    recommended: '5-30 kVA',
    gradient: 'from-blue-500 to-cyan-500',
    features: ['Quiet Operation', 'Compact Design', 'Easy Installation'],
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
  },
  {
    id: 2,
    icon: Store,
    title: 'Retail & Small Business',
    subtitle: 'Shops & Offices',
    description: 'Maintain business operations with reliable backup power for POS systems, computers, and lighting.',
    recommended: '30-65 kVA',
    gradient: 'from-emerald-500 to-teal-500',
    features: ['Fast Startup', 'Load Management', 'Remote Monitoring'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
  },
  {
    id: 3,
    icon: Building2,
    title: 'Commercial',
    subtitle: 'Offices & Hotels',
    description: 'Ensure uninterrupted operations for elevators, HVAC systems, and critical business infrastructure.',
    recommended: '65-125 kVA',
    gradient: 'from-purple-500 to-pink-500',
    features: ['High Capacity', 'Auto-Transfer', 'Load Shedding'],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
  },
  {
    id: 4,
    icon: Factory,
    title: 'Industrial',
    subtitle: 'Manufacturing & Production',
    description: 'Heavy-duty power for continuous operations, machinery, and production lines without interruption.',
    recommended: '125-300 kVA',
    gradient: 'from-amber-500 to-orange-500',
    features: ['Continuous Operation', 'Peak Load Handling', '24/7 Support'],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
  },
  {
    id: 5,
    icon: Hospital,
    title: 'Healthcare',
    subtitle: 'Hospitals & Clinics',
    description: 'Mission-critical power for life-saving equipment, emergency systems, and patient care facilities.',
    recommended: '125-300 kVA',
    gradient: 'from-red-500 to-rose-500',
    features: ['Instant Backup', 'Medical Grade', 'Redundant Systems'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
  },
  {
    id: 6,
    icon: Truck,
    title: 'Events & Construction',
    subtitle: 'Temporary Power',
    description: 'Portable power solutions for outdoor events, construction sites, and temporary installations.',
    recommended: '30-125 kVA',
    gradient: 'from-indigo-500 to-blue-500',
    features: ['Mobile Units', 'Quick Deployment', 'Weather Resistant'],
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600'
  },
];

export default function UseCaseRecommendations() {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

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
      const cardWidth = container.scrollWidth / useCases.length;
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

  React.useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      updateScrollButtons();
      container.addEventListener('scroll', updateScrollButtons);
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Find Your Perfect Match</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Generator recommendations tailored to your specific needs
            </p>
          </motion.div>
        </div>

        {/* Use Cases Grid */}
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
            className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 mb-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex md:contents gap-6 md:gap-0">
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                return (
                  <motion.div
                    key={useCase.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -8 }}
                    className="flex-shrink-0 w-full md:w-auto snap-start group"
                  >
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 h-full flex flex-col">
                      {/* Image Header */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={useCase.image}
                          alt={useCase.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-60 group-hover:opacity-70 transition-opacity`}></div>
                        
                        {/* Icon Badge */}
                        <div className="absolute top-4 left-4 p-3 bg-white dark:bg-gray-900 rounded-xl shadow-lg">
                          <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                        </div>

                        {/* Recommended Badge */}
                        <div className="absolute bottom-4 right-4 px-3 py-1 bg-white dark:bg-gray-900 rounded-full shadow-lg">
                          <span className="text-xs text-emerald-600 dark:text-emerald-400">
                            {useCase.recommended}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="text-xl text-gray-900 dark:text-white mb-1 font-bold">{useCase.title}</h3>
                        <p className="text-sm text-emerald-600 dark:text-emerald-400 mb-3">{useCase.subtitle}</p>
                        
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                          {useCase.description}
                        </p>

                        {/* Features */}
                        <div className="space-y-2 mb-4">
                          {useCase.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <button className="w-full py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 transition-all duration-300 flex items-center justify-center gap-2 group/btn">
                          <span>View Generators</span>
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl md:text-3xl mb-4 font-bold">Not Sure Which Category Fits?</h3>
          <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
            Our power experts will analyze your requirements and recommend the perfect generator solution
          </p>
          <button className="px-8 py-3 bg-white text-emerald-600 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
            <span>Get Free Consultation</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}