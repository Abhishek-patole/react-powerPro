import React from 'react';
import { Heart, Users, Award, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const values = [
  {
    id: 1,
    icon: Heart,
    title: "Passion for Excellence",
    description: "We pour our hearts into every project, striving for excellence in everything we do. Our passion drives us to go above and beyond for our clients.",
    color: "bg-rose-100 text-rose-600"
  },
  {
    id: 2,
    icon: Users,
    title: "Customer-Centric Approach",
    description: "Our clients' success is our success. We listen, understand, and tailor our solutions to meet the unique needs of each partner we work with.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: 3,
    icon: Award,
    title: "Commitment to Quality",
    description: "Quality is never an accident. It's the result of intelligent effort, attention to detail, and unwavering commitment to doing things right.",
    color: "bg-amber-100 text-amber-600"
  },
  {
    id: 4,
    icon: Sparkles,
    title: "Innovation & Creativity",
    description: "We embrace change and continuously innovate to stay ahead of industry trends, delivering cutting-edge solutions that set new standards.",
    color: "bg-purple-100 text-purple-600"
  }
];

export default function OurValue() {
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
      const cardWidth = container.scrollWidth / values.length;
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
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">What We Value</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            The principles that guide our actions and define who we are as a company
          </p>
        </div>

        {/* Values Grid */}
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
            className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:grid md:grid-cols-2 md:gap-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex md:contents gap-8 md:gap-0">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.id}
                    className="flex-shrink-0 w-full md:w-auto snap-start bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all p-8 border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-600 dark:hover:border-emerald-500 hover:-translate-y-1 duration-300"
                  >
                    <div className={`inline-flex items-center justify-center w-14 h-14 ${value.color} dark:bg-opacity-20 rounded-xl mb-4`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-2xl mb-3 font-bold">{value.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="mt-16 bg-gradient-to-br from-emerald-600 to-teal-700 dark:from-emerald-700 dark:to-teal-800 rounded-2xl p-8 md:p-12 text-center text-white">
          <p className="text-2xl md:text-3xl mb-6 leading-relaxed italic">
            "Our values aren't just words on a wall—they're the foundation of every decision we make and every relationship we build."
          </p>
          <div className="flex items-center justify-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=60&h=60&fit=crop"
              alt="CEO"
              className="w-14 h-14 rounded-full object-cover border-2 border-white"
            />
            <div className="text-left">
              <p className="text-lg">Sarah Johnson</p>
              <p className="text-emerald-100 text-sm">Founder & CEO</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}