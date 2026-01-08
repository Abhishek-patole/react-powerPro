import React from 'react';
import { Hotel, UtensilsCrossed, Heart, ShoppingBag, GraduationCap, Home, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const industries = [
  {
    id: 1,
    icon: Hotel,
    title: "Hospitality & Hotels",
    description: "Comprehensive management solutions for hotels, resorts, and boutique accommodations.",
    image: "https://images.unsplash.com/photo-1759975142096-86dbd64ad327?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    services: "Booking systems, guest management, revenue optimization"
  },
  {
    id: 2,
    icon: UtensilsCrossed,
    title: "Restaurants & Dining",
    description: "From reservations to customer feedback, streamline your restaurant operations.",
    image: "https://images.unsplash.com/photo-1762113246607-4299ec3f3214?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    services: "Table management, online ordering, loyalty programs"
  },
  {
    id: 3,
    icon: Heart,
    title: "Healthcare & Wellness",
    description: "Patient-centric solutions for clinics, spas, and wellness centers.",
    image: "https://images.unsplash.com/photo-1655084131262-73cbdc46522b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    services: "Appointment scheduling, patient records, billing"
  },
  {
    id: 4,
    icon: ShoppingBag,
    title: "Retail & E-commerce",
    description: "Modern retail solutions that bridge online and offline shopping experiences.",
    image: "https://images.unsplash.com/photo-1665686310429-ee43624978fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    services: "Inventory management, POS systems, customer analytics"
  },
  {
    id: 5,
    icon: GraduationCap,
    title: "Education & Training",
    description: "Learning management and student engagement platforms for educational institutions.",
    image: "https://images.unsplash.com/photo-1762329352849-f4d0c9e7696a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    services: "Course management, enrollment, progress tracking"
  },
  {
    id: 6,
    icon: Home,
    title: "Real Estate",
    description: "Property management and listing services for real estate professionals.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    services: "Property listings, tenant management, virtual tours"
  }
];

export default function IndustriesWeServe() {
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
      const cardWidth = container.scrollWidth / industries.length;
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
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3">Industries We Serve</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Specialized solutions tailored to the unique needs of different sectors
          </p>
        </motion.div>

        {/* Industries Grid */}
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
            className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex md:contents gap-8 md:gap-0">
              {industries.map((industry, index) => {
                const Icon = industry.icon;
                return (
                  <motion.div
                    key={industry.id}
                    className="flex-shrink-0 w-full md:w-auto snap-start bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:border-emerald-200 dark:hover:border-emerald-800 transition-all overflow-hidden group"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={industry.image}
                        alt={industry.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4">
                        <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-xl flex items-center justify-center shadow-lg border border-gray-200 dark:border-gray-600">
                          <Icon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-gray-900 dark:text-white text-xl mb-2 font-bold">{industry.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                        {industry.description}
                      </p>
                      <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Key Services:</p>
                        <p className="text-sm text-emerald-600 dark:text-emerald-400">{industry.services}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">Don't see your industry? We offer custom solutions too.</p>
          <button className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-md">
            Discuss Your Needs
          </button>
        </div>
      </div>
    </section>
  );
}