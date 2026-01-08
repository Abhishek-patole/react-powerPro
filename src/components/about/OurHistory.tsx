import React from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

const milestones = [
  {
    id: 1,
    year: "2008",
    title: "The Beginning",
    description: "Founded with a vision to transform adventure tourism. Started with 5 properties and a passionate team of 3.",
    image: "https://images.unsplash.com/photo-1744854185466-cf95c3064cec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    id: 2,
    year: "2012",
    title: "Expansion Phase",
    description: "Reached 50 partner properties across 5 countries. Launched our first mobile booking platform.",
    image: "https://images.unsplash.com/photo-1758599543152-a73184816eba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    id: 3,
    year: "2016",
    title: "Going Global",
    description: "Expanded to 20 countries with 200+ properties. Introduced AI-powered booking recommendations.",
    image: "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    id: 4,
    year: "2020",
    title: "Innovation Milestone",
    description: "Launched virtual tours and contactless check-in during pandemic. Helped partners pivot successfully.",
    image: "https://images.unsplash.com/photo-1758518732175-5d608ba3abdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    id: 5,
    year: "2023",
    title: "Industry Leader",
    description: "Serving 500+ properties globally with 2.5M+ guests annually. Named 'Best Travel Tech Platform'.",
    image: "https://images.unsplash.com/photo-1624237489159-9dc263f9cc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    id: 6,
    year: "2025",
    title: "Future Forward",
    description: "Launching sustainability initiative and expanding to emerging markets. Committed to carbon neutrality.",
    image: "https://images.unsplash.com/photo-1758873272216-4ec327947196?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
];

export default function OurHistory() {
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
      const cardWidth = container.scrollWidth / milestones.length;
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
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">Our Journey</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            From humble beginnings to industry leadership, discover the milestones that shaped our story
          </p>
        </div>

        {/* Timeline */}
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

          {/* Vertical Line (Desktop Only) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-emerald-200 dark:bg-emerald-900"></div>

          {/* Mobile: Horizontal Carousel | Desktop: Vertical Timeline */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:space-y-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex md:block gap-8 md:gap-0">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.id}
                  className={`flex-shrink-0 w-full md:w-auto snap-start relative flex flex-col md:flex-row gap-8 items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } ${index > 0 ? 'md:mt-12' : ''}`}
                >
                  {/* Content */}
                  <div className={`flex-1 md:w-1/2 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                    <div className={`inline-block px-4 py-1 bg-emerald-600 dark:bg-emerald-700 text-white rounded-full mb-3 text-sm`}>
                      {milestone.year}
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-2xl mb-2">{milestone.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{milestone.description}</p>
                  </div>

                  {/* Image */}
                  <div className="flex-1 md:w-1/2">
                    <div className="rounded-xl overflow-hidden shadow-lg h-64">
                      <img
                        src={milestone.image}
                        alt={milestone.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Timeline Dot (Desktop Only) */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-emerald-600 dark:bg-emerald-500 rounded-full border-4 border-white dark:border-gray-900 shadow-md"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">17</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Years of Excellence</p>
          </div>
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">500+</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Partner Properties</p>
          </div>
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">35</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Countries Served</p>
          </div>
          <div className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-600 transition-all">
            <div className="text-3xl text-emerald-600 dark:text-emerald-400 mb-1">150+</div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Team Members</p>
          </div>
        </div>
      </div>
    </section>
  );
}