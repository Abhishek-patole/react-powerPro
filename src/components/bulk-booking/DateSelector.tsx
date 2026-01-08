import React, { useState } from 'react';
import { Calendar as CalendarIcon, Plus, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface DateSelectorProps {
  onDatesSelected: (dates: Date[]) => void;
  initialDates?: Date[];
}

export function DateSelector({ onDatesSelected, initialDates = [] }: DateSelectorProps) {
  const [selectedDates, setSelectedDates] = useState<Date[]>(initialDates);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const isDateSelected = (date: Date) => {
    return selectedDates.some(d => 
      d.getDate() === date.getDate() &&
      d.getMonth() === date.getMonth() &&
      d.getFullYear() === date.getFullYear()
    );
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    
    // Don't allow past dates
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (clickedDate < today) {
      return;
    }

    if (isDateSelected(clickedDate)) {
      setSelectedDates(selectedDates.filter(d => 
        !(d.getDate() === clickedDate.getDate() &&
          d.getMonth() === clickedDate.getMonth() &&
          d.getFullYear() === clickedDate.getFullYear())
      ));
    } else {
      setSelectedDates([...selectedDates, clickedDate].sort((a, b) => a.getTime() - b.getTime()));
    }
  };

  const handleRemoveDate = (date: Date) => {
    setSelectedDates(selectedDates.filter(d => d.getTime() !== date.getTime()));
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleConfirm = () => {
    if (selectedDates.length > 0) {
      onDatesSelected(selectedDates);
    }
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Calendar */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Select Booking Dates</CardTitle>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Click on dates to select multiple dates for your bulk booking
            </p>
          </CardHeader>
          <CardContent>
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreviousMonth}
              >
                ←
              </Button>
              <h3 className="text-lg text-gray-900 dark:text-white">
                {monthName}
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={handleNextMonth}
              >
                →
              </Button>
            </div>

            {/* Week Days */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {weekDays.map(day => (
                <div 
                  key={day}
                  className="text-center text-sm text-gray-600 dark:text-gray-400 py-2"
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

                return (
                  <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    disabled={isPast}
                    className={`
                      aspect-square rounded-lg flex items-center justify-center text-sm transition-all
                      ${isPast ? 'text-gray-300 dark:text-gray-700 cursor-not-allowed bg-gray-50 dark:bg-gray-900/50 line-through opacity-40' : ''}
                      ${selected 
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                        : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-emerald-50 dark:hover:bg-emerald-900/20 border border-gray-200 dark:border-gray-700'
                      }
                      ${!isPast && !selected ? 'hover:border-emerald-500' : ''}
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Selected Dates Summary */}
      <div className="lg:col-span-1">
        <Card className="sticky top-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Selected Dates</CardTitle>
              <Badge variant="outline">
                {selectedDates.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {selectedDates.length === 0 ? (
              <div className="text-center py-8">
                <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  No dates selected yet
                </p>
                <p className="text-gray-500 dark:text-gray-500 text-xs mt-2">
                  Click on dates in the calendar to select
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2 max-h-96 overflow-y-auto mb-4">
                  {selectedDates.map((date, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <CalendarIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <div>
                          <div className="text-sm text-gray-900 dark:text-white">
                            {date.toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </div>
                          <div className="text-xs text-gray-600 dark:text-gray-400">
                            {date.toLocaleDateString('en-US', { weekday: 'long' })}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveDate(date)}
                        className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                      >
                        <X className="w-4 h-4 text-red-600 dark:text-red-400" />
                      </button>
                    </div>
                  ))}
                </div>

                <Button 
                  onClick={handleConfirm}
                  className="w-full gap-2"
                  disabled={selectedDates.length === 0}
                >
                  Continue with {selectedDates.length} Date{selectedDates.length > 1 ? 's' : ''}
                  <CalendarIcon className="w-4 h-4" />
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}