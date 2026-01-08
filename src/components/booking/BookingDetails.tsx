import React, { useState, useRef, useEffect } from 'react';
import BookingCalendar from './BookingCalendar';
import SingleDateCalendar from './SingleDateCalendar';
import DateRangePicker from './DateRangePicker';
import { 
  Users, 
  MapPin, 
  Star, 
  Wifi, 
  Coffee, 
  Waves, 
  Dumbbell,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Zap,
  Settings,
  Truck,
  Phone,
  Award,
  TrendingUp,
  Battery,
  Power
} from 'lucide-react';

interface BookingDetailsProps {
  onNavigate?: (page: string) => void;
}

export default function BookingDetails({ onNavigate }: BookingDetailsProps) {
  const [capacity, setCapacity] = useState(100);
  const [selectedGenerator, setSelectedGenerator] = useState<string>('5kva');
  const [selectedDates, setSelectedDates] = useState<{checkIn: Date | null; checkOut: Date | null}>({
    checkIn: null,
    checkOut: null
  });
  const [showMoreServices, setShowMoreServices] = useState(false);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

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
      const cardWidth = container.scrollWidth / generatorTypes.length;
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

  const generatorTypes = [
    {
      id: '5kva',
      name: '5 kVA Generator',
      capacity: '5 kVA',
      tag: 'Entry Series',
      power: '4 kW',
      price: 50,
      description: 'Suitable for homes, small shops, and basic power backup needs.',
      image: 'https://images.unsplash.com/photo-1738918921961-72d2f3f6509e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZW5lcmF0b3IlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY1NjM0MDMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      icon: Zap,
      gradient: 'from-blue-500 to-cyan-500',
      features: ['Compact Design', 'Home Backup', 'Quiet Operation', 'Fuel Efficient']
    },
    {
      id: '30kva',
      name: '30 kVA Generator',
      capacity: '30 kVA',
      tag: 'Mid-Range Series',
      power: '24 kW',
      price: 120,
      description: 'Reliable solution for clinics, retail stores, and small industries.',
      image: 'https://images.unsplash.com/photo-1658260867231-535a1f7c98b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMGdlbmVyYXRvciUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzY1NjM0MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      icon: Settings,
      gradient: 'from-emerald-500 to-teal-500',
      features: ['Medium Capacity', 'Commercial Use', 'Auto Start', 'Weather Resistant']
    },
    {
      id: '65kva',
      name: '65 kVA Generator',
      capacity: '65 kVA',
      tag: 'Commercial Series',
      power: '52 kW',
      price: 200,
      description: 'Ideal for offices, restaurants, and medium commercial usage.',
      image: 'https://images.unsplash.com/photo-1705051278299-7e64ba21437a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWVzZWwlMjBnZW5lcmF0b3J8ZW58MXx8fHwxNzY1NjM0MDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      icon: Award,
      gradient: 'from-amber-500 to-orange-500',
      features: ['Commercial Grade', 'Diesel Powered', 'Extended Runtime', 'Digital Control']
    },
    {
      id: '125kva',
      name: '125 kVA Generator',
      capacity: '125 kVA',
      tag: 'Industrial Series',
      power: '100 kW',
      price: 350,
      description: 'Designed for factories and continuous power applications.',
      image: 'https://images.unsplash.com/photo-1758873263491-f3969d8c6fda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwZ2VuZXJhdG9yfGVufDF8fHx8MTc2NTYzNDAzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      icon: TrendingUp,
      gradient: 'from-purple-500 to-pink-500',
      features: ['Industrial Power', 'Heavy Duty', '3-Phase Output', 'Continuous Operation']
    },
    {
      id: '250kva',
      name: '250 kVA Generator',
      capacity: '250 kVA',
      tag: 'Heavy Industrial Series',
      power: '200 kW',
      price: 500,
      description: 'High-capacity generator for hospitals and large facilities.',
      image: 'https://images.unsplash.com/photo-1738918922725-d70c666ddccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwcG93ZXIlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY1NjEyODcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      icon: Battery,
      gradient: 'from-red-500 to-rose-500',
      features: ['Maximum Power', 'Critical Infrastructure', 'Advanced Monitoring', 'Full Support']
    },
    {
      id: '300kva',
      name: '300 kVA Generator',
      capacity: '300 kVA',
      tag: 'Enterprise Series',
      power: '240 kW',
      price: 750,
      description: 'Maximum power output for critical and large-scale operations.',
      image: 'https://images.unsplash.com/photo-1738918921961-72d2f3f6509e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWF2eSUyMG1hY2hpbmVyeSUyMGdlbmVyYXRvcnxlbnwxfHx8fDE3NjU2MzQwMzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      icon: Power,
      gradient: 'from-indigo-500 to-purple-500',
      features: ['Enterprise Grade', 'Maximum Capacity', 'Premium Installation', 'Priority Support']
    }
  ];

  const services = [
    { icon: Zap, name: 'Power Monitoring', included: true },
    { icon: Settings, name: 'Maintenance', included: true },
    { icon: Truck, name: 'Delivery & Setup', included: true },
    { icon: Phone, name: '24/7 Support', included: true },
    { name: 'Fuel Supply', included: true },
    { name: 'Extended Warranty', included: true },
    { name: 'Priority Service', included: false },
    { name: 'Custom Installation', included: false }
  ];

  const calculateTotal = () => {
    const generator = generatorTypes.find(g => g.id === selectedGenerator);
    if (!generator || !selectedDates.checkIn || !selectedDates.checkOut) return 0;
    
    const days = Math.ceil((selectedDates.checkOut.getTime() - selectedDates.checkIn.getTime()) / (1000 * 60 * 60 * 24));
    return generator.price * days;
  };

  const getDays = () => {
    if (!selectedDates.checkIn || !selectedDates.checkOut) return 0;
    return Math.ceil((selectedDates.checkOut.getTime() - selectedDates.checkIn.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Service Header */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8 mb-8 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-3xl text-gray-900 dark:text-white mb-2 font-bold">PowerPro Generator Rental</h2>
              <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Nationwide Service</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm">4.9 (1,247 reviews)</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600 dark:text-gray-400">Starting from</div>
              <div className="text-3xl text-emerald-600 dark:text-emerald-400">$50<span className="text-lg text-gray-600 dark:text-gray-400">/day</span></div>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Professional generator rental and power solutions for residential, commercial, and industrial needs. 
            All units are professionally maintained, fully tested, and include delivery, setup, and 24/7 support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Calendar & Generator Selection */}
          <div className="lg:col-span-2 space-y-8">
            {/* Calendar Section */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-6">Select Rental Period</h3>
              <DateRangePicker
                startDate={selectedDates.checkIn}
                endDate={selectedDates.checkOut}
                onChange={(start, end) => setSelectedDates({ checkIn: start, checkOut: end })}
              />
            </div>

            {/* Capacity Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-6">Power Requirement (kW)</h3>
              <div className="flex items-center justify-between max-w-xs">
                <button
                  onClick={() => setCapacity(Math.max(10, capacity - 10))}
                  className="w-12 h-12 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <span className="text-2xl text-gray-700 dark:text-gray-300">−</span>
                </button>
                <div className="text-center">
                  <div className="text-3xl text-gray-900 dark:text-white">{capacity}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">kW</div>
                </div>
                <button
                  onClick={() => setCapacity(Math.min(1000, capacity + 10))}
                  className="w-12 h-12 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors"
                >
                  <span className="text-2xl text-gray-700 dark:text-gray-300">+</span>
                </button>
              </div>
            </div>

            {/* Generator Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-6">Choose Your Generator</h3>
              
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

                {/* Mobile: Horizontal Carousel | Desktop: Vertical List */}
                <div 
                  ref={scrollContainerRef}
                  className="overflow-x-auto md:overflow-x-visible scrollbar-hide snap-x snap-mandatory md:space-y-4"
                  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                  <div className="flex md:block gap-4 md:gap-0">
                    {generatorTypes.map((generator) => {
                      const Icon = generator.icon;
                      return (
                        <div
                          key={generator.id}
                          onClick={() => setSelectedGenerator(generator.id)}
                          className={`flex-shrink-0 w-full md:w-auto snap-start border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md ${
                            selectedGenerator === generator.id
                              ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-600'
                          } md:mb-4 last:md:mb-0`}
                        >
                          <div className="flex gap-4">
                            <div className="relative flex-shrink-0">
                              <img
                                src={generator.image}
                                alt={generator.name}
                                className="w-32 h-24 rounded-lg object-cover"
                              />
                              {/* Gradient Overlay */}
                              <div className={`absolute inset-0 bg-gradient-to-br ${generator.gradient} opacity-20 rounded-lg`}></div>
                              
                              {/* Capacity Badge */}
                              <div className="absolute top-2 right-2 bg-white dark:bg-gray-800 rounded-full px-2 py-1 shadow-md border border-gray-200 dark:border-gray-700">
                                <div className="flex items-center gap-1">
                                  <Icon className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                  <span className="text-xs text-gray-900 dark:text-white font-semibold">{generator.capacity}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="text-lg text-gray-900 dark:text-white mb-1">{generator.name}</h4>
                                  <span className="inline-block px-2 py-0.5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded-full text-xs border border-emerald-200 dark:border-emerald-800 mb-2">
                                    {generator.tag}
                                  </span>
                                  <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                                    <Zap className="w-4 h-4" />
                                    <span>{generator.power} Power Output</span>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-2xl text-emerald-600 dark:text-emerald-400">${generator.price}</div>
                                  <div className="text-xs text-gray-600 dark:text-gray-400">per day</div>
                                </div>
                              </div>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 leading-relaxed">
                                {generator.description}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {generator.features.map((feature, index) => (
                                  <span
                                    key={index}
                                    className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                                  >
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 p-8 hover:shadow-lg hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
              <h3 className="text-2xl text-gray-900 dark:text-white mb-6">Included Services</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.slice(0, showMoreServices ? services.length : 4).map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div key={index} className="flex items-center gap-3">
                      {Icon && <Icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
                      {service.included ? (
                        <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <X className="w-5 h-5 text-gray-400 dark:text-gray-600" />
                      )}
                      <span className={service.included ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-600'}>
                        {service.name}
                      </span>
                    </div>
                  );
                })}
              </div>
              <button
                onClick={() => setShowMoreServices(!showMoreServices)}
                className="mt-6 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1 text-sm"
              >
                {showMoreServices ? (
                  <>
                    Show Less <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Show More <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column - Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 sticky top-24 hover:shadow-2xl hover:border-emerald-200 dark:hover:border-emerald-800 transition-all">
              <h3 className="text-xl text-gray-900 dark:text-white mb-6">Rental Summary</h3>
              
              {/* Dates */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Start Date</span>
                  <span className="text-gray-900 dark:text-white">
                    {selectedDates.checkIn ? selectedDates.checkIn.toLocaleDateString() : 'Select date'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">End Date</span>
                  <span className="text-gray-900 dark:text-white">
                    {selectedDates.checkOut ? selectedDates.checkOut.toLocaleDateString() : 'Select date'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Power Needed</span>
                  <span className="text-gray-900 dark:text-white">{capacity} kW</span>
                </div>
              </div>

              {/* Generator Details */}
              <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Generator Type</span>
                  <span className="text-gray-900 dark:text-white">{generatorTypes.find(g => g.id === selectedGenerator)?.name}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600 dark:text-gray-400">Price per day</span>
                  <span className="text-gray-900 dark:text-white">${generatorTypes.find(g => g.id === selectedGenerator)?.price}</span>
                </div>
                {getDays() > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Rental Days</span>
                    <span className="text-gray-900 dark:text-white">{getDays()}</span>
                  </div>
                )}
              </div>

              {/* Pricing */}
              <div className="space-y-3 mb-6">
                {getDays() > 0 && (
                  <>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>${generatorTypes.find(g => g.id === selectedGenerator)?.price} × {getDays()} days</span>
                      <span>${calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Delivery & Setup</span>
                      <span>${150}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 dark:text-gray-400">
                      <span>Insurance</span>
                      <span>${Math.round(calculateTotal() * 0.05)}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <span className="text-lg text-gray-900 dark:text-white">Total</span>
                <span className="text-2xl text-emerald-600 dark:text-emerald-400">
                  ${getDays() > 0 ? Math.round(calculateTotal() + 150 + calculateTotal() * 0.05) : 0}
                </span>
              </div>

              {/* Book Button */}
              <button
                onClick={() => onNavigate?.('checkout')}
                disabled={!selectedDates.checkIn || !selectedDates.checkOut}
                className="w-full py-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {selectedDates.checkIn && selectedDates.checkOut ? 'Proceed to Checkout' : 'Select Dates to Continue'}
              </button>

              {/* Additional Info */}
              <div className="mt-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Free cancellation up to 24 hours</span>
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Same-day delivery available</span>
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Professional installation included</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}