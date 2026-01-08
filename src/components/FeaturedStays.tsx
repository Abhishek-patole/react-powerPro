import React from 'react';
import { MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const stays = [
  {
    id: 1,
    title: "PowerMax 5000 Industrial",
    location: "Heavy-Duty Series",
    description: "5000kW diesel generator for large industrial operations. Auto-start, weather-proof, remote monitoring.",
    price: "$185,000",
    period: "unit",
    image: "https://images.unsplash.com/photo-1636867759143-c28c1e909bd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    detailPage: "generator-65kva"
  },
  {
    id: 2,
    title: "EcoGen 2000 Commercial",
    location: "Eco-Friendly Series",
    description: "2000kW natural gas generator for commercial buildings. Low emissions, quiet operation, energy efficient.",
    price: "$65,000",
    period: "unit",
    image: "https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    detailPage: "generator-30kva"
  },
  {
    id: 3,
    title: "HomeGuard 500 Residential",
    location: "Residential Series",
    description: "500kW propane generator for homes. Smart transfer switch, compact design, easy installation.",
    price: "$12,500",
    period: "unit",
    image: "https://images.unsplash.com/photo-1758873263491-f3969d8c6fda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    detailPage: "generator-5kva"
  }
];

interface FeaturedStaysProps {
  onNavigate?: (page: string) => void;
}

export default function FeaturedStays({ onNavigate }: FeaturedStaysProps) {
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
      const cardWidth = container.scrollWidth / stays.length;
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
    <section id="stays" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Featured Generators</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Top-rated power solutions for every application</p>
        </motion.div>

        {/* Cards Grid */}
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
            className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 mb-10"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex md:contents gap-8 md:gap-0">
              {stays.map((stay, index) => (
                <motion.div
                  key={stay.id}
                  className="flex-shrink-0 w-full md:w-auto snap-start bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group border dark:border-gray-700 flex flex-col"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={stay.image}
                      alt={stay.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Price Badge */}
                    <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-full px-4 py-2 shadow-md border dark:border-gray-700">
                      <span className="text-emerald-600 dark:text-emerald-400">{stay.price}</span>
                      <span className="text-gray-600 dark:text-gray-400 text-sm">/{stay.period}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-gray-900 dark:text-white text-xl mb-2 font-bold">{stay.title}</h3>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-3">
                      <MapPin className="w-4 h-4" />
                      <span>{stay.location}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed flex-grow">
                      {stay.description}
                    </p>
                    <button
                      className="w-full py-3 bg-emerald-600 dark:bg-emerald-500 text-white rounded-lg hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-colors"
                      onClick={() => onNavigate && onNavigate(stay.detailPage)}
                    >
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* View More Button */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <button className="px-8 py-3 border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-600 dark:hover:bg-emerald-400 hover:text-white dark:hover:text-gray-900 transition-colors">
            View All Stays
          </button>
        </motion.div>
      </div>
    </section>
  );
}