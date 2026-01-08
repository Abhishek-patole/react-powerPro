import React, { useState, useEffect, useMemo } from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isAfter,
  isBefore,
  addDays,
  startOfWeek,
  endOfWeek,
  differenceInDays,
  setMonth,
  setYear,
  getYear,
  getMonth,
  isToday,
  isValid,
  startOfDay,
  isWeekend,
} from "date-fns";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../ui/utils";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { useLanguage } from "../LanguageProvider";

// Design Tokens
const PRIMARY_COLOR = "#1C4E8E";

interface DateRangePickerProps {
  startDate: Date | null;
  endDate: Date | null;
  onChange: (startDate: Date | null, endDate: Date | null) => void;
  minDate?: Date;
}

export default function DateRangePicker({
  startDate,
  endDate,
  onChange,
  minDate = new Date(),
}: DateRangePickerProps) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  
  // Internal state for pending selection
  const [tempStartDate, setTempStartDate] = useState<Date | null>(startDate);
  const [tempEndDate, setTempEndDate] = useState<Date | null>(endDate);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  
  // Sync internal state when props change
  useEffect(() => {
    setTempStartDate(startDate);
    setTempEndDate(endDate);
  }, [startDate, endDate, isOpen]);

  // View state for calendars
  // Left calendar view date
  const [viewDate, setViewDate] = useState<Date>(startDate || new Date());
  
  // Mobile view toggle
  const [mobileView, setMobileView] = useState<"start" | "end">("start");

  const handleApply = () => {
    onChange(tempStartDate, tempEndDate);
    setIsOpen(false);
  };

  const handleClear = () => {
    setTempStartDate(null);
    setTempEndDate(null);
  };

  const formatDateDisplay = (date: Date | null, placeholder: string) => {
    if (!date) return placeholder;
    return format(date, "MMM d, yyyy");
  };

  const totalDays = useMemo(() => {
    if (tempStartDate && tempEndDate) {
      const diff = differenceInDays(tempEndDate, tempStartDate);
      return diff >= 0 ? diff + 1 : 0; // Inclusive count
    }
    return 0;
  }, [tempStartDate, tempEndDate]);

  // Handle date selection logic
  const handleDateClick = (date: Date) => {
    // If selecting start date (or restarting selection)
    if (!tempStartDate || (tempStartDate && tempEndDate)) {
      setTempStartDate(date);
      setTempEndDate(null);
      // If on mobile, switch to end date view automatically
      if (window.innerWidth < 768) {
        setMobileView("end");
      }
    } else if (tempStartDate && !tempEndDate) {
      // Selecting end date
      if (isBefore(date, tempStartDate)) {
        // If clicked before start date, make it the new start date
        setTempStartDate(date);
      } else {
        setTempEndDate(date);
      }
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <div className="w-full cursor-pointer relative">
            <button
            className={cn(
                "w-full flex items-center gap-3 px-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl text-left hover:border-[#1C4E8E] dark:hover:border-[#1C4E8E] focus:outline-none focus:ring-2 focus:ring-[#1C4E8E] dark:focus:ring-[#1C4E8E] transition-all",
                isOpen && "ring-2 ring-[#1C4E8E] border-[#1C4E8E]"
            )}
            >
            <CalendarIcon className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
            <div className="flex-1 flex items-center justify-between">
                <span className={cn("text-base", !startDate && "text-gray-500")}>
                {startDate && endDate
                    ? `${format(startDate, "MMM d, yyyy")} – ${format(endDate, "MMM d, yyyy")}`
                    : startDate
                    ? `${format(startDate, "MMM d, yyyy")} – Select end date`
                    : "Select rental period"}
                </span>
                {startDate && endDate && (
                <span className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-300 hidden sm:inline-block">
                    {differenceInDays(endDate, startDate) + 1} days
                </span>
                )}
            </div>
            </button>
        </div>
      </PopoverTrigger>
      <PopoverContent 
        className="w-auto p-0 border-0 shadow-xl rounded-2xl overflow-hidden bg-white dark:bg-gray-950" 
        align="start"
        sideOffset={8}
      >
        <div className="flex flex-col w-[350px] md:w-[700px] max-w-[90vw]">
            {/* Top Bar - Active Selection Display */}
            <div className="bg-gray-50/50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800 p-4 flex items-center justify-between">
                <div 
                    className={cn(
                        "flex flex-col cursor-pointer transition-opacity",
                        mobileView === 'start' ? "opacity-100" : "opacity-50 md:opacity-100"
                    )}
                    onClick={() => setMobileView('start')}
                >
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-medium mb-1">Start Date</span>
                    <div className="text-sm font-bold text-[#0F2346] dark:text-white bg-white dark:bg-gray-800 px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 shadow-sm min-w-[120px]">
                        {formatDateDisplay(tempStartDate, "Select Date")}
                    </div>
                </div>
                
                <ArrowRight className="w-4 h-4 text-gray-400 mx-2" />
                
                <div 
                    className={cn(
                        "flex flex-col cursor-pointer transition-opacity",
                        mobileView === 'end' ? "opacity-100" : "opacity-50 md:opacity-100"
                    )}
                    onClick={() => setMobileView('end')}
                >
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-medium mb-1">End Date</span>
                    <div className="text-sm font-bold text-[#0F2346] dark:text-white bg-white dark:bg-gray-800 px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 shadow-sm min-w-[120px]">
                         {formatDateDisplay(tempEndDate, "Select Date")}
                    </div>
                </div>
            </div>

            {/* Calendars Container */}
            <div className="flex flex-col md:flex-row p-4 gap-6">
                {/* Left Calendar (Start Date Focus or Month 1) */}
                <div className={cn("flex-1", mobileView === 'end' && "hidden md:block")}>
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-semibold text-[#1C4E8E]">Start Date</span>
                        {/* Month Navigation for Left Calendar (controls viewDate) */}
                    </div>
                    <CalendarGrid 
                        month={viewDate} 
                        onChangeMonth={setViewDate}
                        startDate={tempStartDate}
                        endDate={tempEndDate}
                        hoverDate={hoverDate}
                        onHover={setHoverDate}
                        onDateClick={handleDateClick}
                        minDate={minDate}
                        showNextButton={false} // Only show prev button on left calendar in dual view
                    />
                </div>

                <div className="hidden md:block w-px bg-gray-100 dark:bg-gray-800 mx-2" />

                {/* Right Calendar (End Date Focus or Month 2) */}
                <div className={cn("flex-1", mobileView === 'start' && "hidden md:block")}>
                    <div className="flex items-center justify-between mb-4">
                         <span className="text-sm font-semibold text-[#1C4E8E]">End Date</span>
                    </div>
                    <CalendarGrid 
                        month={addMonths(viewDate, 1)} 
                        onChangeMonth={(date) => setViewDate(subMonths(date, 1))}
                        startDate={tempStartDate}
                        endDate={tempEndDate}
                        hoverDate={hoverDate}
                        onHover={setHoverDate}
                        onDateClick={handleDateClick}
                        minDate={minDate}
                        showPrevButton={false} // Only show next button on right calendar
                    />
                </div>
            </div>

            {/* Footer Summary & Actions */}
            <div className="bg-gray-50/50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-800 p-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                            Total Rental Period: <span className="text-[#1C4E8E] font-bold">{totalDays} Days</span>
                        </span>
                        <span className="text-xs text-gray-500">Daily rate applied at checkout</span>
                    </div>
                    
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                        <Button 
                            variant="ghost" 
                            onClick={handleClear}
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
                        >
                            Clear Dates
                        </Button>
                        <Button 
                            onClick={handleApply}
                            className="bg-[#1C4E8E] hover:bg-[#153e70] text-white min-w-[100px] font-medium"
                            disabled={!tempStartDate || !tempEndDate}
                        >
                            Apply
                        </Button>
                    </div>
                </div>
            </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// Subcomponents

function CalendarGrid({ 
    month, 
    onChangeMonth, 
    startDate, 
    endDate, 
    hoverDate,
    onHover,
    onDateClick, 
    minDate,
    showPrevButton = true,
    showNextButton = true
}: {
    month: Date,
    onChangeMonth: (date: Date) => void,
    startDate: Date | null,
    endDate: Date | null,
    hoverDate: Date | null,
    onHover: (date: Date | null) => void,
    onDateClick: (date: Date) => void,
    minDate: Date,
    showPrevButton?: boolean,
    showNextButton?: boolean
}) {
    const days = useMemo(() => {
        const start = startOfWeek(startOfMonth(month));
        const end = endOfWeek(endOfMonth(month));
        return eachDayOfInterval({ start, end });
    }, [month]);

    const handlePrevMonth = () => onChangeMonth(subMonths(month, 1));
    const handleNextMonth = () => onChangeMonth(addMonths(month, 1));
    const handleYearChange = (yearStr: string) => onChangeMonth(setYear(month, parseInt(yearStr)));
    const handleMonthChange = (monthStr: string) => onChangeMonth(setMonth(month, parseInt(monthStr)));

    // Generate years for dropdown (current year - 1 to + 5)
    const years = useMemo(() => {
        const currentYear = new Date().getFullYear();
        return Array.from({ length: 7 }, (_, i) => currentYear - 1 + i);
    }, []);

    const months = [
        "January", "February", "March", "April", "May", "June", 
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div>
            {/* Navigation Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                    {showPrevButton && (
                        <button 
                            onClick={handlePrevMonth}
                            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4 text-gray-500" />
                        </button>
                    )}
                    
                    <div className="flex items-center gap-1">
                        <Select value={month.getMonth().toString()} onValueChange={handleMonthChange}>
                            <SelectTrigger className="h-8 border-none bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 px-2 gap-1 text-sm font-semibold text-gray-900 dark:text-white focus:ring-0 w-[100px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {months.map((m, i) => (
                                    <SelectItem key={m} value={i.toString()}>{m}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={month.getFullYear().toString()} onValueChange={handleYearChange}>
                            <SelectTrigger className="h-8 border-none bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 px-2 gap-1 text-sm font-semibold text-gray-900 dark:text-white focus:ring-0 w-[80px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {years.map((y) => (
                                    <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {showNextButton && (
                        <button 
                            onClick={handleNextMonth}
                            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors"
                        >
                            <ChevronRight className="w-4 h-4 text-gray-500" />
                        </button>
                    )}
                </div>
            </div>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                    <div key={day} className="text-center text-xs font-medium text-gray-400 py-1">
                        {day}
                    </div>
                ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-y-1">
                {days.map((date, idx) => {
                    const isCurrentMonth = isSameMonth(date, month);
                    const isSelectedStart = startDate && isSameDay(date, startDate);
                    const isSelectedEnd = endDate && isSameDay(date, endDate);
                    
                    // Range Logic
                    const isInRange = startDate && endDate && isAfter(date, startDate) && isBefore(date, endDate);
                    
                    // Preview Logic
                    const isInPreview = startDate && !endDate && hoverDate && isAfter(date, startDate) && isBefore(date, hoverDate);
                    const isPreviewEnd = startDate && !endDate && hoverDate && isSameDay(date, hoverDate) && isAfter(hoverDate, startDate);

                    const isDisabled = isBefore(date, startOfDay(minDate));
                    
                    const isWeekendDay = isWeekend(date);

                    return (
                        <div key={idx} className="relative p-0.5">
                            {/* Range Background Connector */}
                            {(isInRange || isInPreview) && (
                                <div className={cn(
                                    "absolute top-0.5 bottom-0.5 left-0 right-0",
                                    isInRange ? "bg-[#1C4E8E]/10" : "bg-[#1C4E8E]/10"
                                )} />
                            )}
                            {/* Connectors for start/end */}
                            {((isSelectedStart && (endDate || hoverDate)) || (isSelectedEnd) || (isPreviewEnd)) && (
                                <div className={cn(
                                    "absolute top-0.5 bottom-0.5 left-0 right-0",
                                    (isInRange || isInPreview) ? "bg-[#1C4E8E]/10" : "",
                                    isSelectedStart && (endDate || (hoverDate && isAfter(hoverDate, startDate))) ? "left-1/2 right-0 rounded-l-none" : "hidden",
                                    (isSelectedEnd || isPreviewEnd) ? "left-0 right-1/2 rounded-r-none" : "hidden"
                                )} />
                            )}
                            
                            <button
                                onClick={() => !isDisabled && onDateClick(date)}
                                onMouseEnter={() => !isDisabled && onHover(date)}
                                onMouseLeave={() => onHover(null)}
                                disabled={isDisabled}
                                className={cn(
                                    "relative w-full aspect-square flex items-center justify-center text-sm rounded-lg transition-all z-10",
                                    !isCurrentMonth && "opacity-30",
                                    isDisabled && "text-gray-300 dark:text-gray-600 cursor-not-allowed hover:bg-transparent line-through opacity-40 bg-gray-50 dark:bg-gray-900/50",
                                    !isDisabled && !isSelectedStart && !isSelectedEnd && !isPreviewEnd && "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300",
                                    (isSelectedStart || isSelectedEnd || isPreviewEnd) && "bg-[#1C4E8E] text-white shadow-md font-bold hover:bg-[#153e70]",
                                    isToday(date) && !isSelectedStart && !isSelectedEnd && !isPreviewEnd && "ring-1 ring-[#1C4E8E] text-[#1C4E8E] font-medium"
                                )}
                            >
                                {format(date, "d")}
                                {isWeekendDay && !isSelectedStart && !isSelectedEnd && !isPreviewEnd && !isDisabled && (
                                    <div className="absolute bottom-1 w-1 h-1 bg-gray-300 rounded-full" />
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}