import React, { useState, useRef, useEffect } from 'react';
import { Clock, Calendar, CalendarRange, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    icon: Clock,
    title: "Hourly Rental",
    description: "Flexible short-term generator rental solutions perfect for events, emergency backup, and temporary power needs.",
    image: "https://images.unsplash.com/photo-1668871100416-1a4c90acd0ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0YWJsZSUyMGdlbmVyYXRvciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NjU2MjI2MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    detailDescription: "Get power exactly when you need it with our flexible hourly rental service. Perfect for short events, emergency situations, and temporary power needs. Our portable generators are ready to deploy within hours."
  },
  {
    id: 2,
    icon: Calendar,
    title: "Daily Rental",
    description: "Cost-effective daily rental plans ideal for construction sites, outdoor events, and short-term projects.",
    image: "https://images.unsplash.com/photo-1761701250408-8fefee701342?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZ2VuZXJhdG9yJTIwZmFjaWxpdHl8ZW58MXx8fHwxNzY1NjIyNjI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    detailDescription: "Economical daily rental plans designed for construction sites, outdoor events, and short-term projects. Enjoy reliable power with 24/7 technical support and same-day delivery options available."
  },
  {
    id: 3,
    icon: CalendarRange,
    title: "Weekly Rental",
    description: "Extended rental options with discounted rates for ongoing projects and medium-term power requirements.",
    image: "https://images.unsplash.com/photo-1705051278299-7e64ba21437a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5lcmF0b3IlMjBtYWludGVuYW5jZSUyMHJlcGFpcnxlbnwxfHx8fDE3NjU2MjI2MjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    detailDescription: "Long-term solutions at competitive weekly rates. Ideal for ongoing construction projects, seasonal events, and extended power outages. Includes regular maintenance and fuel management services."
  }
];

export default function ServicesWeOffer() {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const toggleFlip = (id: number) => {
    setFlippedCards(prev => 
      prev.includes(id) 
        ? prev.filter(cardId => cardId !== id)
        : [...prev, id]
    );
  };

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
      const cardWidth = container.scrollWidth / services.length;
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
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <motion.div
          className="absolute w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          style={{ top: '10%', left: '10%' }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ bottom: '10%', right: '10%' }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-4xl text-gray-900 dark:text-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Services We Offer
          </motion.h2>
          <motion.p 
            className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Comprehensive power solutions and support services to keep your operations running smoothly
          </motion.p>
        </motion.div>

        {/* Services Grid */}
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
              {services.map((service, index) => {
                const Icon = service.icon;
                const isFlipped = flippedCards.includes(service.id);
                return (
                  <motion.div
                    key={service.id}
                    className="flex-shrink-0 w-full md:w-auto snap-start relative h-80 cursor-pointer"
                    onClick={() => toggleFlip(service.id)}
                    style={{ perspective: '1000px' }}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    whileHover={{ y: -10 }}
                  >
                    <motion.div
                      className="relative w-full h-full transition-transform duration-700"
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                      }}
                      animate={!isFlipped ? {
                        boxShadow: [
                          '0 4px 20px rgba(16, 185, 129, 0.1)',
                          '0 8px 30px rgba(16, 185, 129, 0.2)',
                          '0 4px 20px rgba(16, 185, 129, 0.1)'
                        ]
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {/* Front of Card */}
                      <div
                        className="absolute w-full h-full bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all p-8 border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-600 dark:hover:border-emerald-500"
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden'
                        }}
                      >
                        <motion.div 
                          className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl mb-4"
                          whileHover={{ rotate: 360, scale: 1.1 }}
                          transition={{ duration: 0.5 }}
                        >
                          <Icon className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                        </motion.div>
                        <h3 className="text-gray-900 dark:text-white text-xl mb-3 font-bold">{service.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                          {service.description}
                        </p>
                        <motion.p 
                          className="text-emerald-600 dark:text-emerald-400 text-sm"
                          animate={{ x: [0, 10, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          Click to learn more →
                        </motion.p>
                      </div>

                      {/* Back of Card */}
                      <div
                        className="absolute w-full h-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl border-2 border-emerald-600 dark:border-emerald-500 overflow-hidden"
                        style={{
                          backfaceVisibility: 'hidden',
                          WebkitBackfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)'
                        }}
                      >
                        <motion.img 
                          src={service.image} 
                          alt={service.title}
                          className="w-full h-40 object-cover"
                          initial={{ scale: 1 }}
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        />
                        <div className="p-6">
                          <h3 className="text-gray-900 dark:text-white text-xl mb-3">{service.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                            {service.detailDescription}
                          </p>
                          <motion.p 
                            className="text-emerald-600 dark:text-emerald-400 text-sm mt-4"
                            animate={{ x: [0, -10, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            ← Click to go back
                          </motion.p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <motion.button 
            className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-md relative overflow-hidden group"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(16, 185, 129, 0.5)' }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10">Explore All Services</span>
            <motion.div
              className="absolute inset-0 bg-white opacity-0"
              animate={{ opacity: [0, 0.2, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}