import React from 'react';
import { Clock, Calendar, CalendarRange, ChevronLeft, ChevronRight } from 'lucide-react';

const services = [
  {
    id: 1,
    icon: Clock,
    title: "Hourly Rental",
    description: "Flexible short-term generator rental solutions perfect for events, emergency backup, and temporary power needs.",
    image: "https://images.unsplash.com/photo-1759692071712-adc78a8516c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwZ2VuZXJhdG9yJTIwcG93ZXIlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY1NjIzNDUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    detailedDescription: "Our hourly rental service provides immediate access to high-quality generators for short-term needs. Perfect for outdoor events, emergency power backup, and situations requiring quick deployment. We offer flexible rates with no minimum commitment, ensuring you only pay for what you need."
  },
  {
    id: 2,
    icon: Calendar,
    title: "Daily Rental",
    description: "Cost-effective daily rental plans ideal for construction sites, outdoor events, and short-term projects.",
    image: "https://images.unsplash.com/photo-1759692071712-adc78a8516c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwZ2VuZXJhdG9yfGVufDF8fHx8MTc2NTYyMzQ1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    detailedDescription: "Daily rental plans offer cost-effective solutions for construction sites, film productions, and outdoor events. Our generators are fully maintained and tested before deployment. Includes 24/7 technical support, fuel options, and same-day delivery for urgent requirements."
  },
  {
    id: 3,
    icon: CalendarRange,
    title: "Weekly Rental",
    description: "Extended rental options with discounted rates for ongoing projects and medium-term power requirements.",
    image: "https://images.unsplash.com/photo-1678776292498-b0697d51eadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0YWJsZSUyMHBvd2VyJTIwZ2VuZXJhdG9yfGVufDF8fHx8MTc2NTYyMzQ1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    detailedDescription: "Weekly rentals provide excellent value for medium-term projects with discounted rates. Ideal for construction phases, facility maintenance, or temporary installations. Includes scheduled maintenance visits, fuel management options, and flexible extension terms without penalty."
  }
];

export default function ServicesWeOfferHome() {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const [flippedCards, setFlippedCards] = React.useState<number[]>([]);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  const toggleFlip = (serviceId: number) => {
    setFlippedCards(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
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

  React.useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      updateScrollButtons();
      container.addEventListener('scroll', updateScrollButtons);
      return () => container.removeEventListener('scroll', updateScrollButtons);
    }
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Services We Offer</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive power solutions and support services to keep your operations running smoothly
          </p>
        </div>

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
              {services.map((service) => {
                const Icon = service.icon;
                const isFlipped = flippedCards.includes(service.id);
                
                return (
                  <div
                    key={service.id}
                    className="flex-shrink-0 w-full md:w-auto snap-start h-[400px] cursor-pointer perspective-1000"
                    onClick={() => toggleFlip(service.id)}
                  >
                    <style>{`
                      .flip-card-inner {
                        position: relative;
                        width: 100%;
                        height: 100%;
                        transition: transform 0.6s;
                        transform-style: preserve-3d;
                      }
                      
                      .flip-card-inner.flipped {
                        transform: rotateY(180deg);
                      }
                      
                      .flip-card-front, .flip-card-back {
                        position: absolute;
                        width: 100%;
                        height: 100%;
                        backface-visibility: hidden;
                        -webkit-backface-visibility: hidden;
                      }
                      
                      .flip-card-back {
                        transform: rotateY(180deg);
                      }
                      
                      .perspective-1000 {
                        perspective: 1000px;
                      }
                    `}</style>
                    
                    <div className={`flip-card-inner ${isFlipped ? 'flipped' : ''}`}>
                      {/* Front Side */}
                      <div className="flip-card-front">
                        <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-md hover:shadow-xl transition-all p-8 border-2 border-gray-200 dark:border-gray-600 hover:border-emerald-600 dark:hover:border-emerald-500 h-full flex flex-col">
                          <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl mb-4">
                            <Icon className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <h3 className="text-gray-900 dark:text-white text-xl mb-3 font-bold">{service.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4 flex-grow">
                            {service.description}
                          </p>
                          <p className="text-emerald-600 dark:text-emerald-400 text-sm">
                            Click to learn more →
                          </p>
                        </div>
                      </div>
                      
                      {/* Back Side */}
                      <div className="flip-card-back">
                        <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-md overflow-hidden h-full border-2 border-emerald-600 dark:border-emerald-500">
                          <div className="h-40 overflow-hidden">
                            <img 
                              src={service.image} 
                              alt={service.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-6">
                            <h3 className="text-gray-900 dark:text-white text-xl mb-3">{service.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-4">
                              {service.detailedDescription}
                            </p>
                            <p className="text-emerald-600 dark:text-emerald-400 text-sm">
                              ← Click to go back
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button className="px-8 py-3 bg-emerald-600 dark:bg-emerald-500 text-white rounded-lg hover:bg-emerald-700 dark:hover:bg-emerald-600 transition-colors shadow-md">
            Explore All Services
          </button>
        </div>
      </div>
    </section>
  );
}