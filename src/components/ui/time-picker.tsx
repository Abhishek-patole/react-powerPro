import React, { useState, useRef, useEffect } from 'react';
import { Clock, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TimePickerProps {
  value: string;
  onChange: (time: string) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  helperText?: string;
  format?: '12h' | '24h';
  className?: string;
}

export function TimePicker({
  value,
  onChange,
  label,
  placeholder = 'Select time',
  disabled = false,
  error,
  helperText,
  format = '24h',
  className = ''
}: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const selectedItemRef = useRef<HTMLButtonElement>(null);

  // Generate time options
  const generateTimeOptions = () => {
    const options: string[] = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time24 = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
        options.push(time24);
      }
    }
    return options;
  };

  const timeOptions = generateTimeOptions();

  // Convert 24h to 12h format
  const format12h = (time24: string) => {
    const [hours, minutes] = time24.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return `${hours12}:${String(minutes).padStart(2, '0')} ${period}`;
  };

  // Get display value
  const getDisplayValue = () => {
    if (!value) return '';
    return format === '12h' ? format12h(value) : value;
  };

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Scroll to selected item when dropdown opens
  useEffect(() => {
    if (isOpen && selectedItemRef.current && dropdownRef.current) {
      selectedItemRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const currentIndex = timeOptions.findIndex(t => t === value);

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          if (currentIndex < timeOptions.length - 1) {
            onChange(timeOptions[currentIndex + 1]);
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (currentIndex > 0) {
            onChange(timeOptions[currentIndex - 1]);
          }
          break;
        case 'Enter':
          e.preventDefault();
          setIsOpen(false);
          setSearchQuery('');
          break;
        case 'Escape':
          e.preventDefault();
          setIsOpen(false);
          setSearchQuery('');
          break;
        default:
          // Type to search
          if (e.key.length === 1 && /[0-9]/.test(e.key)) {
            setSearchQuery(prev => prev + e.key);
            const found = timeOptions.find(t => t.startsWith(searchQuery + e.key));
            if (found) {
              onChange(found);
            }
          }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, value, timeOptions, onChange, searchQuery]);

  // Clear search query after delay
  useEffect(() => {
    if (searchQuery) {
      const timer = setTimeout(() => setSearchQuery(''), 1000);
      return () => clearTimeout(timer);
    }
  }, [searchQuery]);

  const handleSelect = (time: string) => {
    onChange(time);
    setIsOpen(false);
    setSearchQuery('');
  };

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Label */}
      {label && (
        <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {helperText && (
            <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
              {helperText}
            </span>
          )}
        </label>
      )}

      {/* Input Field - Fully Clickable */}
      <motion.button
        type="button"
        onClick={toggleDropdown}
        disabled={disabled}
        className={`
          w-full px-4 py-3 
          bg-white dark:bg-gray-900 
          border rounded-xl
          text-left text-sm
          flex items-center justify-between gap-2
          transition-all duration-200
          ${error 
            ? 'border-red-300 dark:border-red-700 focus:ring-2 focus:ring-red-500/20' 
            : isOpen
              ? 'border-emerald-500 dark:border-emerald-500 ring-2 ring-emerald-500/20'
              : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
          }
          ${disabled 
            ? 'opacity-50 cursor-not-allowed bg-gray-50 dark:bg-gray-800' 
            : 'cursor-pointer hover:shadow-md'
          }
        `}
        whileHover={!disabled ? { y: -1 } : {}}
        whileTap={!disabled ? { scale: 0.995 } : {}}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={`
            flex-shrink-0 w-10 h-10 rounded-lg 
            flex items-center justify-center
            transition-colors duration-200
            ${isOpen 
              ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' 
              : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
            }
          `}>
            <Clock className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <span className={`
              block truncate
              ${value 
                ? 'text-gray-900 dark:text-white' 
                : 'text-gray-400 dark:text-gray-500'
              }
            `}>
              {value ? getDisplayValue() : placeholder}
            </span>
          </div>
        </div>
        <ChevronDown 
          className={`
            w-5 h-5 flex-shrink-0 text-gray-400 dark:text-gray-500 
            transition-transform duration-200
            ${isOpen ? 'rotate-180' : ''}
          `} 
        />
      </motion.button>

      {/* Error Message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1"
        >
          <span className="w-1 h-1 bg-red-600 dark:bg-red-400 rounded-full" />
          {error}
        </motion.p>
      )}

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="
              absolute z-50 mt-2 w-full
              bg-white dark:bg-gray-800
              border border-gray-200 dark:border-gray-700
              rounded-xl shadow-xl
              overflow-hidden
            "
            style={{
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.05)'
            }}
          >
            {/* Dropdown Header */}
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {format === '24h' ? '24-hour format' : '12-hour format'}
                {searchQuery && (
                  <span className="ml-2 text-emerald-600 dark:text-emerald-400">
                    Searching: {searchQuery}
                  </span>
                )}
              </p>
            </div>

            {/* Time Options - Scrollable */}
            <div className="max-h-64 overflow-y-auto custom-scrollbar">
              {timeOptions.map((time) => {
                const isSelected = time === value;
                const displayTime = format === '12h' ? format12h(time) : time;

                return (
                  <motion.button
                    key={time}
                    ref={isSelected ? selectedItemRef : null}
                    onClick={() => handleSelect(time)}
                    className={`
                      w-full px-4 py-2.5
                      text-left text-sm
                      flex items-center justify-between gap-2
                      transition-colors duration-150
                      ${isSelected
                        ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                      }
                    `}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.1 }}
                  >
                    <span className={isSelected ? 'font-medium' : ''}>
                      {displayTime}
                    </span>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      >
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Dropdown Footer */}
            <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Use ↑↓ arrow keys to navigate
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #D1D5DB;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #9CA3AF;
        }
        :global(.dark) .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #4B5563;
        }
        :global(.dark) .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6B7280;
        }
      `}</style>
    </div>
  );
}
