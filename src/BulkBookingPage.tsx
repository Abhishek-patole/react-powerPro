import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Zap, 
  Plus, 
  Minus, 
  ChevronRight, 
  ChevronDown,
  X,
  Check,
  ArrowLeft,
  ArrowRight,
  Save,
  Eye,
  Trash2,
  Copy,
  MapPinned,
  Timer,
  Truck,
  Fuel,
  Shield,
  RefreshCw
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Badge } from './components/ui/badge';
import { Card } from './components/ui/card';
import { TimePicker } from './components/ui/time-picker';
import { Switch } from './components/ui/switch';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import Header from './components/Header';
import Footer from './components/Footer';
import { useLanguage } from './components/LanguageProvider';

interface GeneratorBooking {
  id: string;
  generatorType: string;
  quantity: number;
  location: string;
  numberOfShifts: number;
  startTime: string;
  endTime: string;
  isExpanded: boolean;
  standbyGenerator: boolean;
  extraShiftReady: boolean;
  includeTransport: boolean;
  includeFuel: boolean;
}

interface DateBooking {
  id: string;
  date: Date;
  generators: GeneratorBooking[];
}

interface BulkBookingPageProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isAuthenticated: boolean;
  onAuthToggle: () => void;
}

// Generator types with pricing
const GENERATOR_TYPES = [
  { value: '5kva', label: '5 kVA', price: 500 },
  { value: '25kva', label: '25 kVA', price: 1200 },
  { value: '62kva', label: '62 kVA', price: 2500 },
  { value: '82kva', label: '82 kVA', price: 3200 },
  { value: '125kva', label: '125 kVA', price: 4500 },
  { value: '180kva', label: '180 kVA', price: 6000 },
  { value: '250kva', label: '250 kVA', price: 8500 }
];

const SHIFT_DURATION = 6; // hours per shift

export default function BulkBookingPage({ 
  onNavigate, 
  currentPage, 
  isAuthenticated, 
  onAuthToggle 
}: BulkBookingPageProps) {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [dateBookings, setDateBookings] = useState<DateBooking[]>([]);
  const [showCalendar, setShowCalendar] = useState(false);

  // Step 1: Date Selection
  const steps = [
    { number: 1, title: 'Select Dates', icon: Calendar },
    { number: 2, title: 'Configure Booking', icon: Zap },
    { number: 3, title: 'Review & Pay', icon: Check }
  ];

  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handleDateToggle = (date: Date) => {
    const dateKey = date.toDateString();
    const isSelected = selectedDates.some(d => d.toDateString() === dateKey);
    
    if (isSelected) {
      setSelectedDates(selectedDates.filter(d => d.toDateString() !== dateKey));
      setDateBookings(dateBookings.filter(db => db.date.toDateString() !== dateKey));
    } else {
      setSelectedDates([...selectedDates, date].sort((a, b) => a.getTime() - b.getTime()));
      setDateBookings([
        ...dateBookings,
        {
          id: `date-${Date.now()}-${Math.random()}`,
          date,
          generators: []
        }
      ]);
    }
  };

  const handleContinueToConfig = () => {
    if (selectedDates.length === 0) {
      toast.error('Please select at least one date');
      return;
    }
    setCurrentStep(2);
    toast.success(`${selectedDates.length} date(s) selected`);
  };

  const handleAddGenerator = (dateId: string) => {
    const newGenerator: GeneratorBooking = {
      id: `gen-${Date.now()}-${Math.random()}`,
      generatorType: '25kva',
      quantity: 1,
      location: '',
      numberOfShifts: 1,
      startTime: '09:00',
      endTime: '15:00',
      isExpanded: true,
      standbyGenerator: false,
      extraShiftReady: false,
      includeTransport: false,
      includeFuel: false
    };

    setDateBookings(dateBookings.map(db => 
      db.id === dateId 
        ? { ...db, generators: [...db.generators, newGenerator] }
        : db
    ));
  };

  const handleUpdateGenerator = (dateId: string, genId: string, updates: Partial<GeneratorBooking>) => {
    setDateBookings(dateBookings.map(db => 
      db.id === dateId
        ? {
            ...db,
            generators: db.generators.map(gen =>
              gen.id === genId ? { ...gen, ...updates } : gen
            )
          }
        : db
    ));
  };

  const handleDeleteGenerator = (dateId: string, genId: string) => {
    setDateBookings(dateBookings.map(db => 
      db.id === dateId
        ? { ...db, generators: db.generators.filter(gen => gen.id !== genId) }
        : db
    ));
    toast.success('Generator removed');
  };

  const handleDuplicateGenerator = (dateId: string, genId: string) => {
    const dateBooking = dateBookings.find(db => db.id === dateId);
    const generator = dateBooking?.generators.find(g => g.id === genId);
    
    if (generator) {
      const duplicated: GeneratorBooking = {
        ...generator,
        id: `gen-${Date.now()}-${Math.random()}`,
        isExpanded: false
      };
      
      setDateBookings(dateBookings.map(db => 
        db.id === dateId
          ? { ...db, generators: [...db.generators, duplicated] }
          : db
      ));
      toast.success('Generator duplicated');
    }
  };

  const calculateEndTime = (startTime: string, shifts: number) => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes = (hours * 60) + minutes + (shifts * SHIFT_DURATION * 60);
    const endHours = Math.floor(totalMinutes / 60) % 24;
    const endMinutes = totalMinutes % 60;
    return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;
  };

  const handleShiftChange = (dateId: string, genId: string, shifts: number) => {
    const dateBooking = dateBookings.find(db => db.id === dateId);
    const generator = dateBooking?.generators.find(g => g.id === genId);
    
    if (generator) {
      const newEndTime = calculateEndTime(generator.startTime, shifts);
      handleUpdateGenerator(dateId, genId, { 
        numberOfShifts: shifts,
        endTime: newEndTime
      });
    }
  };

  const handleStartTimeChange = (dateId: string, genId: string, startTime: string) => {
    const dateBooking = dateBookings.find(db => db.id === dateId);
    const generator = dateBooking?.generators.find(g => g.id === genId);
    
    if (generator) {
      const newEndTime = calculateEndTime(startTime, generator.numberOfShifts);
      handleUpdateGenerator(dateId, genId, { 
        startTime,
        endTime: newEndTime
      });
    }
  };

  const calculateTotalCost = () => {
    let total = 0;
    dateBookings.forEach(dateBooking => {
      dateBooking.generators.forEach(gen => {
        const generatorType = GENERATOR_TYPES.find(g => g.value === gen.generatorType);
        if (generatorType) {
          total += generatorType.price * gen.quantity * gen.numberOfShifts;
        }
      });
    });
    return total;
  };

  const canProceedToReview = () => {
    return dateBookings.every(db => 
      db.generators.length > 0 && 
      db.generators.every(gen => gen.location.trim() !== '')
    );
  };

  const handleContinueToReview = () => {
    if (!canProceedToReview()) {
      toast.error('Please add at least one generator for each date and fill all location fields');
      return;
    }
    setCurrentStep(3);
  };

  // Use geolocation
  const handleGetLocation = (dateId: string, genId: string) => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`;
          handleUpdateGenerator(dateId, genId, { location });
          toast.success('Location captured');
        },
        (error) => {
          toast.error('Unable to get location. Please enter manually.');
        }
      );
    } else {
      toast.error('Geolocation not supported');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-emerald-950/10">
      <Header 
        onNavigate={onNavigate} 
        currentPage={currentPage}
        isAuthenticated={isAuthenticated}
        onAuthToggle={onAuthToggle}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          <h1 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2">
            📅 New Generator Booking
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Book single or multiple generators across different dates with flexible shift management
          </p>
        </motion.div>

        {/* Stepper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-lg">
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700 -z-10">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500"
                  initial={{ width: '0%' }}
                  animate={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {steps.map((step, index) => {
                const StepIcon = step.icon;
                const isActive = currentStep === step.number;
                const isCompleted = currentStep > step.number;
                
                return (
                  <div key={step.number} className="flex flex-col items-center flex-1 relative z-10">
                    <motion.button
                      onClick={() => {
                        if (step.number < currentStep) {
                          setCurrentStep(step.number as 1 | 2 | 3);
                        }
                      }}
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                        isActive
                          ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/50'
                          : isCompleted
                          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={step.number > currentStep}
                    >
                      {isCompleted ? (
                        <Check className="w-7 h-7" />
                      ) : (
                        <StepIcon className="w-7 h-7" />
                      )}
                    </motion.button>
                    <div className="mt-3 text-center">
                      <p className={`text-sm font-semibold ${
                        isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        Step {step.number}
                      </p>
                      <p className={`text-xs mt-0.5 ${
                        isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-500'
                      }`}>
                        {step.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          {/* STEP 1: Select Dates */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-gray-200 dark:border-gray-700 shadow-xl">
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl text-gray-900 dark:text-white mb-1">
                        Select Booking Dates
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Choose one or multiple dates for your generator rental
                      </p>
                    </div>
                    <Badge variant="outline" className="text-lg px-4 py-2">
                      {selectedDates.length} {selectedDates.length === 1 ? 'date' : 'dates'}
                    </Badge>
                  </div>

                  {/* Calendar Component */}
                  <MiniCalendar
                    selectedDates={selectedDates}
                    onDateToggle={handleDateToggle}
                    currentMonth={currentMonth}
                    onMonthChange={setCurrentMonth}
                  />

                  {/* Selected Dates Pills */}
                  {selectedDates.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6"
                    >
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Selected Dates:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedDates.map((date, index) => (
                          <motion.div
                            key={date.toDateString()}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Badge 
                              variant="secondary" 
                              className="px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center gap-2"
                            >
                              <Calendar className="w-3 h-3" />
                              {date.toLocaleDateString('en-US', { 
                                weekday: 'short', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                              <button
                                onClick={() => handleDateToggle(date)}
                                className="ml-1 hover:bg-emerald-200 dark:hover:bg-emerald-800 rounded-full p-0.5 transition-colors"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Continue Button */}
                  <div className="mt-8 flex justify-end">
                    <Button
                      onClick={handleContinueToConfig}
                      disabled={selectedDates.length === 0}
                      size="lg"
                      className="gap-2"
                    >
                      Continue to Configuration
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* STEP 2: Configure Booking */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {dateBookings.map((dateBooking, dateIndex) => (
                <DateConfigCard
                  key={dateBooking.id}
                  dateBooking={dateBooking}
                  onAddGenerator={() => handleAddGenerator(dateBooking.id)}
                  onUpdateGenerator={(genId, updates) => handleUpdateGenerator(dateBooking.id, genId, updates)}
                  onDeleteGenerator={(genId) => handleDeleteGenerator(dateBooking.id, genId)}
                  onDuplicateGenerator={(genId) => handleDuplicateGenerator(dateBooking.id, genId)}
                  onGetLocation={(genId) => handleGetLocation(dateBooking.id, genId)}
                  onShiftChange={(genId, shifts) => handleShiftChange(dateBooking.id, genId, shifts)}
                  onStartTimeChange={(genId, time) => handleStartTimeChange(dateBooking.id, genId, time)}
                />
              ))}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(1)}
                  className="gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Dates
                </Button>
                <Button
                  onClick={handleContinueToReview}
                  disabled={!canProceedToReview()}
                  size="lg"
                  className="gap-2"
                >
                  Review Booking
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Review & Pay */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <ReviewSummary
                dateBookings={dateBookings}
                totalCost={calculateTotalCost()}
                onBack={() => setCurrentStep(2)}
                onConfirm={() => {
                  toast.success('Booking confirmed! Redirecting to payment...');
                  setTimeout(() => onNavigate('checkout'), 1500);
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

// Mini Calendar Component
function MiniCalendar({ 
  selectedDates, 
  onDateToggle,
  currentMonth,
  onMonthChange
}: { 
  selectedDates: Date[];
  onDateToggle: (date: Date) => void;
  currentMonth: Date;
  onMonthChange: (date: Date) => void;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const isDateSelected = (date: Date) => {
    return selectedDates.some(d => d.toDateString() === date.toDateString());
  };

  const handlePrevMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-800/50 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePrevMonth}
          className="w-10 h-10 p-0"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
        </Button>
        <h3 className="text-lg text-gray-900 dark:text-white">
          {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={handleNextMonth}
          className="w-10 h-10 p-0"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Week Days */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map(day => (
          <div 
            key={day}
            className="text-center text-xs text-gray-600 dark:text-gray-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-2">
        {/* Empty cells for days before month starts */}
        {Array.from({ length: startingDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Actual days */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);
          const isPast = date < today;
          const selected = isDateSelected(date);
          const isToday = date.toDateString() === today.toDateString();

          return (
            <motion.button
              key={day}
              onClick={() => !isPast && onDateToggle(date)}
              disabled={isPast}
              whileHover={!isPast ? { scale: 1.05 } : {}}
              whileTap={!isPast ? { scale: 0.95 } : {}}
              className={`
                aspect-square rounded-lg flex items-center justify-center text-sm transition-all relative
                ${isPast ? 'text-gray-300 dark:text-gray-700 cursor-not-allowed bg-gray-50 dark:bg-gray-900/50 line-through opacity-40' : ''}
                ${selected 
                  ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30' 
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border border-gray-200 dark:border-gray-700'
                }
                ${!isPast && !selected ? 'hover:border-emerald-500' : ''}
                ${isToday && !selected ? 'ring-2 ring-emerald-500' : ''}
              `}
            >
              {day}
              {isToday && !selected && (
                <span className="absolute bottom-1 w-1 h-1 bg-emerald-500 rounded-full" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// Date Config Card Component
function DateConfigCard({ 
  dateBooking,
  onAddGenerator,
  onUpdateGenerator,
  onDeleteGenerator,
  onDuplicateGenerator,
  onGetLocation,
  onShiftChange,
  onStartTimeChange
}: {
  dateBooking: DateBooking;
  onAddGenerator: () => void;
  onUpdateGenerator: (genId: string, updates: Partial<GeneratorBooking>) => void;
  onDeleteGenerator: (genId: string) => void;
  onDuplicateGenerator: (genId: string) => void;
  onGetLocation: (genId: string) => void;
  onShiftChange: (genId: string, shifts: number) => void;
  onStartTimeChange: (genId: string, time: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden"
    >
      {/* Date Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl">
                {dateBooking.date.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h3>
              <p className="text-sm text-emerald-100">
                {dateBooking.generators.length} generator{dateBooking.generators.length !== 1 ? 's' : ''} configured
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
            {dateBooking.date.toLocaleDateString('en-US', { year: 'numeric' })}
          </Badge>
        </div>
      </div>

      {/* Generators List */}
      <div className="p-6 space-y-4">
        {dateBooking.generators.map((generator, index) => (
          <GeneratorCard
            key={generator.id}
            generator={generator}
            index={index}
            onUpdate={(updates) => onUpdateGenerator(generator.id, updates)}
            onDelete={() => onDeleteGenerator(generator.id)}
            onDuplicate={() => onDuplicateGenerator(generator.id)}
            onGetLocation={() => onGetLocation(generator.id)}
            onShiftChange={(shifts) => onShiftChange(generator.id, shifts)}
            onStartTimeChange={(time) => onStartTimeChange(generator.id, time)}
          />
        ))}

        {/* Add Generator Button */}
        <motion.button
          onClick={onAddGenerator}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-emerald-500 dark:hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          <Plus className="w-5 h-5" />
          <span className="text-sm">Add Generator</span>
        </motion.button>
      </div>
    </motion.div>
  );
}

// Generator Card Component (Glassmorphism)
function GeneratorCard({ 
  generator,
  index,
  onUpdate,
  onDelete,
  onDuplicate,
  onGetLocation,
  onShiftChange,
  onStartTimeChange
}: {
  generator: GeneratorBooking;
  index: number;
  onUpdate: (updates: Partial<GeneratorBooking>) => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onGetLocation: () => void;
  onShiftChange: (shifts: number) => void;
  onStartTimeChange: (time: string) => void;
}) {
  const generatorType = GENERATOR_TYPES.find(g => g.value === generator.generatorType);
  const totalCost = generatorType ? generatorType.price * generator.quantity * generator.numberOfShifts : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      {/* Card Header */}
      <div className="px-6 py-4 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onUpdate({ isExpanded: !generator.isExpanded })}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
          >
            <ChevronDown 
              className={`w-5 h-5 text-gray-600 dark:text-gray-400 transition-transform ${
                generator.isExpanded ? 'rotate-0' : '-rotate-90'
              }`}
            />
          </button>
          <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h4 className="text-sm text-gray-900 dark:text-white">
              Generator #{index + 1}
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {generatorType?.label} • {generator.quantity} unit{generator.quantity > 1 ? 's' : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
            ₹{totalCost.toLocaleString()}
          </Badge>
          <button
            onClick={onDuplicate}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition-colors"
            title="Duplicate"
          >
            <Copy className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
          <button
            onClick={onDelete}
            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
          </button>
        </div>
      </div>

      {/* Card Content */}
      <AnimatePresence>
        {generator.isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Generator Type */}
              <div className="space-y-2">
                <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Generator Type
                </label>
                <select
                  value={generator.generatorType}
                  onChange={(e) => onUpdate({ generatorType: e.target.value })}
                  className="w-full px-4 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                >
                  {GENERATOR_TYPES.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label} - ₹{type.price}/shift
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <label className="text-sm text-gray-700 dark:text-gray-300">
                  Quantity
                </label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdate({ quantity: Math.max(1, generator.quantity - 1) })}
                    disabled={generator.quantity <= 1}
                    className="w-10 h-10 flex items-center justify-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="number"
                    value={generator.quantity}
                    onChange={(e) => onUpdate({ quantity: Math.max(1, parseInt(e.target.value) || 1) })}
                    className="flex-1 px-4 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-center text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    min="1"
                  />
                  <button
                    onClick={() => onUpdate({ quantity: generator.quantity + 1 })}
                    className="w-10 h-10 flex items-center justify-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Site Location
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={generator.location}
                    onChange={(e) => onUpdate({ location: e.target.value })}
                    placeholder="Enter site address or coordinates"
                    className="flex-1 px-4 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                  <Button
                    onClick={onGetLocation}
                    variant="outline"
                    size="sm"
                    className="gap-2 shrink-0"
                    title="Use current location"
                  >
                    <MapPinned className="w-4 h-4" />
                    <span className="hidden sm:inline">Get Location</span>
                  </Button>
                </div>
              </div>

              {/* Number of Shifts */}
              <div className="space-y-2">
                <label className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Timer className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  Number of Shifts
                  <span className="text-xs text-gray-500">(6 hrs each)</span>
                </label>
                <input
                  type="number"
                  value={generator.numberOfShifts}
                  onChange={(e) => onShiftChange(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  min="1"
                />
              </div>

              {/* Start Time */}
              <div className="space-y-2">
                <TimePicker
                  value={generator.startTime}
                  onChange={(time) => onStartTimeChange(time)}
                  label="Start Time"
                  helperText="Select shift start time"
                  format="24h"
                />
              </div>

              {/* End Time (Auto-calculated) */}
              <div className="md:col-span-2 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
                    <Clock className="w-4 h-4" />
                    <span>End Time (Auto-calculated)</span>
                  </div>
                  <Badge variant="secondary" className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
                    {generator.endTime}
                  </Badge>
                </div>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                  Based on {generator.numberOfShifts} shift{generator.numberOfShifts > 1 ? 's' : ''} × 6 hours = {generator.numberOfShifts * 6} hours total
                </p>
              </div>

              {/* Optional Services - 2 Column Grid */}
              <div className="md:col-span-2 space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">Optional Services</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Standby Generator Toggle */}
                  <div className="p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                          <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 dark:text-white">Standby Generator</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Backup unit on-site</p>
                        </div>
                      </div>
                      <Switch
                        checked={generator.standbyGenerator}
                        onCheckedChange={(checked) => onUpdate({ standbyGenerator: checked })}
                      />
                    </div>
                  </div>

                  {/* Extra Shift Ready Toggle */}
                  <div className="p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                          <RefreshCw className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 dark:text-white">Extra Shift Ready</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Pre-book extension</p>
                        </div>
                      </div>
                      <Switch
                        checked={generator.extraShiftReady}
                        onCheckedChange={(checked) => onUpdate({ extraShiftReady: checked })}
                      />
                    </div>
                  </div>

                  {/* Include Transport Toggle */}
                  <div className="p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                          <Truck className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 dark:text-white">Include Transport</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Delivery & Pickup</p>
                        </div>
                      </div>
                      <Switch
                        checked={generator.includeTransport}
                        onCheckedChange={(checked) => onUpdate({ includeTransport: checked })}
                      />
                    </div>
                  </div>

                  {/* Include Fuel Toggle */}
                  <div className="p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                          <Fuel className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 dark:text-white">Include Fuel</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Full tank service</p>
                        </div>
                      </div>
                      <Switch
                        checked={generator.includeFuel}
                        onCheckedChange={(checked) => onUpdate({ includeFuel: checked })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Review Summary Component
function ReviewSummary({ 
  dateBookings,
  totalCost,
  onBack,
  onConfirm
}: {
  dateBookings: DateBooking[];
  totalCost: number;
  onBack: () => void;
  onConfirm: () => void;
}) {
  const totalGenerators = dateBookings.reduce((sum, db) => sum + db.generators.length, 0);
  const totalShifts = dateBookings.reduce((sum, db) => 
    sum + db.generators.reduce((genSum, gen) => genSum + gen.numberOfShifts, 0), 0
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      {/* Summary Card */}
      <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-gray-200 dark:border-gray-700 shadow-xl">
        <div className="p-8">
          <h2 className="text-2xl text-gray-900 dark:text-white mb-6">Booking Summary</h2>
          
          {/* Overview Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 mb-1">
                <Calendar className="w-4 h-4" />
                <span className="text-xs">Total Dates</span>
              </div>
              <p className="text-2xl text-emerald-900 dark:text-emerald-100">{dateBookings.length}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 text-blue-700 dark:text-blue-300 mb-1">
                <Zap className="w-4 h-4" />
                <span className="text-xs">Total Generators</span>
              </div>
              <p className="text-2xl text-blue-900 dark:text-blue-100">{totalGenerators}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-xs">Total Shifts</span>
              </div>
              <p className="text-2xl text-purple-900 dark:text-purple-100">{totalShifts}</p>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="space-y-4">
            {dateBookings.map((dateBooking) => (
              <div 
                key={dateBooking.id}
                className="p-4 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm text-gray-900 dark:text-white">
                    {dateBooking.date.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="space-y-2 pl-6">
                  {dateBooking.generators.map((gen, index) => {
                    const genType = GENERATOR_TYPES.find(g => g.value === gen.generatorType);
                    const cost = genType ? genType.price * gen.quantity * gen.numberOfShifts : 0;
                    return (
                      <div key={gen.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            #{index + 1}
                          </Badge>
                          <span className="text-gray-700 dark:text-gray-300">
                            {genType?.label} × {gen.quantity} • {gen.numberOfShifts} shift{gen.numberOfShifts > 1 ? 's' : ''}
                          </span>
                        </div>
                        <span className="text-gray-900 dark:text-white">
                          ₹{cost.toLocaleString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Total Cost */}
          <div className="mt-8 p-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl">
            <div className="flex items-center justify-between text-white">
              <div>
                <p className="text-sm text-emerald-100 mb-1">Total Amount</p>
                <p className="text-3xl">₹{totalCost.toLocaleString()}</p>
              </div>
              <Check className="w-12 h-12 text-white/30" />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex items-center gap-4">
            <Button
              variant="outline"
              onClick={onBack}
              className="flex-1 gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Edit
            </Button>
            <Button
              onClick={onConfirm}
              className="flex-1 gap-2"
              size="lg"
            >
              <Check className="w-5 h-5" />
              Confirm & Pay
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}