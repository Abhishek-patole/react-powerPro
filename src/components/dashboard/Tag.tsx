import React from 'react';
import { cn } from '../ui/utils';

interface TagProps {
  variant?: 'silent' | 'urgent' | 'heavy-use' | 'outdoor' | 'indoor' | 'event' | 'construction' | 'hospital' | 'default';
  children: React.ReactNode;
  className?: string;
}

export function Tag({ variant = 'default', children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs transition-colors',
        {
          'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400': variant === 'silent',
          'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400': variant === 'urgent',
          'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400': variant === 'heavy-use',
          'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400': variant === 'outdoor',
          'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400': variant === 'indoor',
          'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400': variant === 'event',
          'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400': variant === 'construction',
          'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400': variant === 'hospital',
          'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300': variant === 'default',
        },
        className
      )}
    >
      {children}
    </span>
  );
}
