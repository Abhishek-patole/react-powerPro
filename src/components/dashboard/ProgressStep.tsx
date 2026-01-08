import React from 'react';
import { Check, Calendar, Wrench, Zap, Truck, ClipboardCheck, Play, Clock } from 'lucide-react';
import { cn } from '../ui/utils';

export interface Step {
  id: string;
  label: string;
  status: 'completed' | 'active' | 'upcoming';
  date?: string;
  time?: string;
}

interface ProgressStepProps {
  step: Step;
  isLast?: boolean;
}

export function ProgressStep({ step, isLast = false }: ProgressStepProps) {
  const getIcon = (label: string) => {
    const lowerLabel = label.toLowerCase();
    if (lowerLabel.includes('confirmed')) return Calendar;
    if (lowerLabel.includes('inspection')) return ClipboardCheck;
    if (lowerLabel.includes('generator')) return Zap;
    if (lowerLabel.includes('technician')) return Wrench;
    if (lowerLabel.includes('dispatch')) return Truck;
    if (lowerLabel.includes('install')) return Wrench;
    if (lowerLabel.includes('progress')) return Play;
    if (lowerLabel.includes('pickup')) return Clock;
    return Check;
  };

  const Icon = getIcon(step.label);

  return (
    <div className="flex gap-4">
      {/* Icon Column */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            'flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all',
            {
              'bg-emerald-600 border-emerald-600 text-white': step.status === 'completed',
              'bg-emerald-100 border-emerald-600 text-emerald-600 dark:bg-emerald-900/30': step.status === 'active',
              'bg-gray-100 border-gray-300 text-gray-400 dark:bg-gray-800 dark:border-gray-600': step.status === 'upcoming',
            }
          )}
        >
          {step.status === 'completed' ? (
            <Check className="w-5 h-5" />
          ) : (
            <Icon className="w-5 h-5" />
          )}
        </div>
        
        {/* Connector Line */}
        {!isLast && (
          <div
            className={cn(
              'w-0.5 h-16 mt-2 transition-colors',
              {
                'bg-emerald-600': step.status === 'completed',
                'bg-emerald-300 dark:bg-emerald-700': step.status === 'active',
                'bg-gray-300 dark:bg-gray-600': step.status === 'upcoming',
              }
            )}
          />
        )}
      </div>

      {/* Content Column */}
      <div className="flex-1 pb-8">
        <h4
          className={cn(
            'mb-1 transition-colors',
            {
              'text-foreground': step.status === 'completed' || step.status === 'active',
              'text-muted-foreground': step.status === 'upcoming',
            }
          )}
        >
          {step.label}
        </h4>
        {(step.date || step.time) && (
          <p className="text-sm text-muted-foreground">
            {step.date} {step.time && `at ${step.time}`}
          </p>
        )}
        {step.status === 'active' && (
          <div className="mt-2 inline-flex items-center gap-2 px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-full text-xs">
            <div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full animate-pulse" />
            In Progress
          </div>
        )}
      </div>
    </div>
  );
}
