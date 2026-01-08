import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface BookingCalendarProps {
  selectedDates: {
    checkIn: Date | null;
    checkOut: Date | null;
  };
  onDateChange: (dates: { checkIn: Date | null; checkOut: Date | null }) => void;
}

export default function BookingCalendar({ selectedDates, onDateChange }: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingCheckOut, setSelectingCheckOut] = useState(false);

  const daysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Don't allow past dates
    if (clickedDate < today) return;

    if (!selectedDates.checkIn || selectingCheckOut) {
      if (!selectedDates.checkIn) {
        // First click - set check-in
        onDateChange({ checkIn: clickedDate, checkOut: null });
        setSelectingCheckOut(true);
      } else if (clickedDate > selectedDates.checkIn) {
        // Second click - set check-out
        onDateChange({ checkIn: selectedDates.checkIn, checkOut: clickedDate });
        setSelectingCheckOut(false);
      } else {
        // Clicked before check-in, reset
        onDateChange({ checkIn: clickedDate, checkOut: null });
        setSelectingCheckOut(true);
      }
    } else {
      // Reset selection
      onDateChange({ checkIn: clickedDate, checkOut: null });
      setSelectingCheckOut(true);
    }
  };

  const isDateInRange = (day: number) => {
    if (!selectedDates.checkIn || !selectedDates.checkOut) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date > selectedDates.checkIn && date < selectedDates.checkOut;
  };

  const isCheckIn = (day: number) => {
    if (!selectedDates.checkIn) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toDateString() === selectedDates.checkIn.toDateString();
  };

  const isCheckOut = (day: number) => {
    if (!selectedDates.checkOut) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toDateString() === selectedDates.checkOut.toDateString();
  };

  const isPastDate = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const renderCalendar = () => {
    const days = [];
    const totalDays = daysInMonth(currentMonth);
    const startDay = firstDayOfMonth(currentMonth);

    // Empty cells for days before month starts
    for (let i = 0; i < startDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="aspect-square"></div>
      );
    }

    // Days of the month
    for (let day = 1; day <= totalDays; day++) {
      const inRange = isDateInRange(day);
      const checkIn = isCheckIn(day);
      const checkOut = isCheckOut(day);
      const past = isPastDate(day);

      days.push(
        <button
          key={day}
          onClick={() => handleDateClick(day)}
          disabled={past}
          className={`aspect-square rounded-lg flex items-center justify-center text-sm transition-all relative
            ${past ? 'text-gray-300 dark:text-gray-700 cursor-not-allowed bg-gray-50 dark:bg-gray-900/50 line-through opacity-40' : 'hover:bg-emerald-100 dark:hover:bg-emerald-900/30 cursor-pointer'}
            ${checkIn ? 'bg-emerald-600 text-white hover:bg-emerald-700' : ''}
            ${checkOut ? 'bg-emerald-600 text-white hover:bg-emerald-700' : ''}
            ${inRange ? 'bg-emerald-100 dark:bg-emerald-900/20 text-emerald-900 dark:text-emerald-100' : ''}
            ${!checkIn && !checkOut && !inRange && !past ? 'text-gray-900 dark:text-white' : ''}
          `}
        >
          {day}
          {checkIn && (
            <span className="absolute -bottom-1 text-xs">In</span>
          )}
          {checkOut && (
            <span className="absolute -bottom-1 text-xs">Out</span>
          )}
        </button>
      );
    }

    return days;
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={previousMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <h4 className="text-lg text-gray-900 dark:text-white">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h4>
        <button
          onClick={nextMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>

      {/* Day Names */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {dayNames.map((day) => (
          <div key={day} className="text-center text-sm text-gray-600 dark:text-gray-400 py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {renderCalendar()}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-600 dark:bg-emerald-500 rounded"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-emerald-100 dark:bg-emerald-900/30 rounded"></div>
          <span>In Range</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-100 dark:bg-gray-700 rounded"></div>
          <span>Available</span>
        </div>
      </div>
    </div>
  );
}