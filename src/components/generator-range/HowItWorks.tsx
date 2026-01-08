import React from 'react';
import { Search, Calculator, Calendar, Truck, Settings, CheckCircle, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const steps = [
  {
    id: 1,
    number: '01',
    icon: Search,
    title: 'Choose Your Generator',
    description: 'Browse our range and select the perfect generator based on your power requirements. Use our filters to narrow down options.',
    color: 'from-blue-500 to-cyan-500',
    details: ['Filter by capacity', 'Compare features', 'Read specifications']
  },
  {
    id: 2,
    number: '02',
    icon: Calculator,
    title: 'Get Instant Quote',
    description: 'Receive a transparent, detailed quote instantly. No hidden charges. Choose your rental duration and any add-on services.',
    color: 'from-emerald-500 to-teal-500',
    details: ['Transparent pricing', 'Flexible plans', 'Add-on options']
  },
  {
    id: 3,
    number: '03',
    icon: Calendar,
    title: 'Schedule Delivery',
    description: 'Pick a convenient delivery date and time. Same-day delivery available in select areas. Track your delivery in real-time.',
    color: 'from-purple-500 to-pink-500',
    details: ['Flexible scheduling', 'Same-day available', 'GPS tracking']
  },
  {
    id: 4,
    number: '04',
    icon: Truck,
    title: 'We Deliver & Setup',
    description: 'Our certified technicians deliver and professionally install your generator. Complete safety checks and site assessment included.',
    color: 'from-amber-500 to-orange-500',
    details: ['Professional delivery', 'Expert installation', 'Safety inspection']
  },
  {
    id: 5,
    number: '05',
    icon: Settings,
    title: 'Maintenance & Support',
    description: 'Enjoy 24/7 support throughout your rental period. Regular maintenance checks ensure optimal performance at all times.',
    color: 'from-red-500 to-rose-500',
    details: ['24/7 support hotline', 'Regular maintenance', 'Remote monitoring']
  },
  {
    id: 6,
    number: '06',
    icon: CheckCircle,
    title: 'Easy Return',
    description: 'Schedule a pickup when you\'re done. We handle dismantling and removal. Hassle-free return process with quality inspection.',
    color: 'from-indigo-500 to-blue-500',
    details: ['Flexible return', 'We dismantle', 'Final inspection']
  },
];

export default function HowItWorks() {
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
      const cardWidth = container.scrollWidth / steps.length;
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
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl text-gray-900 dark:text-white mb-3 font-bold">How It Works</h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Six simple steps to power your world
            </p>
          </motion.div>
        </div>

        {/* Desktop Timeline View */}
        <div className="hidden lg:block relative mb-16">
          {/* Connection Line */}
          <div className="absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-emerald-500 to-indigo-500 opacity-20"></div>

          <div className="grid grid-cols-6 gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="relative"
                >
                  {/* Number Badge */}
                  <div className="flex justify-center mb-6">
                    <div className={`relative w-16 h-16 rounded-full bg-gradient-to-br ${step.color} p-0.5`}>
                      <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
                        <span className={`text-lg bg-gradient-to-br ${step.color} bg-clip-text text-transparent`}>
                          {step.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className={`mx-auto w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-gray-900 dark:text-white mb-2 text-sm">{step.title}</h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Card View */}
        <div className="lg:hidden relative mb-12">
          {/* Carousel Navigation Buttons (Mobile/Tablet Only) */}
          {canScrollLeft && (
            <button
              onClick={() => scrollByCards('left')}
              className="lg:hidden absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-full p-3 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scrollByCards('right')}
              className="lg:hidden absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-full p-3 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Horizontal Carousel */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto scrollbar-hide snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex gap-6">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex-shrink-0 w-full snap-start"
                  >
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all shadow-md">
                      <div className="flex gap-4">
                        {/* Icon & Number */}
                        <div className="flex-shrink-0">
                          <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-2 shadow-lg relative`}>
                            <Icon className="w-8 h-8 text-white" />
                            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center text-xs text-gray-900 dark:text-white">
                              {index + 1}
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-grow">
                          <h3 className="text-lg text-gray-900 dark:text-white mb-2">{step.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                            {step.description}
                          </p>
                          
                          {/* Details */}
                          <div className="flex flex-wrap gap-2">
                            {step.details.map((detail, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                              >
                                <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                {detail}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden"
        >
          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/10 rounded-full"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl mb-4 font-bold">Ready to Get Started?</h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us for their power needs
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-3 bg-white text-emerald-600 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2 shadow-lg">
                <span>Browse Generators</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors">
                Talk to an Expert
              </button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl mb-1">5000+</div>
                <div className="text-white/80 text-sm">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl mb-1">98%</div>
                <div className="text-white/80 text-sm">Satisfaction Rate</div>
              </div>
              <div>
                <div className="text-3xl mb-1">24/7</div>
                <div className="text-white/80 text-sm">Support Available</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}