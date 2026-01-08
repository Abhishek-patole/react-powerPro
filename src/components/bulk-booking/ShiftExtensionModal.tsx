import React, { useState, useEffect } from 'react';
import { Clock, AlertTriangle, Plus, Zap } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface ShiftExtensionModalProps {
  isOpen: boolean;
  onClose: () => void;
  shiftData: {
    generatorSize?: string;
    location?: string;
    currentShiftEnd?: string;
    estimatedCostPerShift?: number;
  } | null;
  onExtend: (additionalShifts: number) => void;
}

export function ShiftExtensionModal({ isOpen, onClose, shiftData, onExtend }: ShiftExtensionModalProps) {
  const [additionalShifts, setAdditionalShifts] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(30); // minutes

  useEffect(() => {
    if (!isOpen) return;

    // Simulate countdown timer
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleExtend = () => {
    onExtend(additionalShifts);
    onClose();
  };

  const totalCost = (shiftData?.estimatedCostPerShift || 4500) * additionalShifts;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <DialogTitle>Shift Ending Soon</DialogTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your current rental shift is about to end
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Timer Warning */}
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <span className="text-sm text-gray-900 dark:text-white">Time Remaining</span>
              </div>
              <Badge className="bg-orange-600 text-white">
                {timeRemaining} minutes
              </Badge>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Current shift ends at {shiftData?.currentShiftEnd || '6:00 PM'}
            </p>
          </div>

          {/* Current Booking Info */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <h4 className="text-sm text-gray-700 dark:text-gray-300 mb-3">Current Booking</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Generator</span>
                <span className="text-gray-900 dark:text-white">{shiftData?.generatorSize || '125 kVA'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Location</span>
                <span className="text-gray-900 dark:text-white">{shiftData?.location || 'Hotel Blueberry'}</span>
              </div>
            </div>
          </div>

          {/* Extension Options */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-3">
              Extend by additional shifts
            </label>
            
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[1, 2, 3].map(num => (
                <button
                  key={num}
                  onClick={() => setAdditionalShifts(num)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    additionalShifts === num
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300'
                  }`}
                >
                  <div className="text-2xl text-gray-900 dark:text-white mb-1">{num}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {num * 6} hrs
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAdditionalShifts(Math.max(1, additionalShifts - 1))}
                disabled={additionalShifts <= 1}
              >
                -
              </Button>
              <div className="flex-1 text-center">
                <div className="text-2xl text-gray-900 dark:text-white">{additionalShifts}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  shift{additionalShifts > 1 ? 's' : ''} ({additionalShifts * 6} hours)
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAdditionalShifts(additionalShifts + 1)}
              >
                +
              </Button>
            </div>
          </div>

          {/* Cost Summary */}
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-700 dark:text-gray-300">Extension Cost</span>
              <div className="text-right">
                <div className="text-xl text-emerald-600 dark:text-emerald-400">
                  ₹{totalCost.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  ₹{(shiftData?.estimatedCostPerShift || 4500).toLocaleString()} × {additionalShifts}
                </div>
              </div>
            </div>
          </div>

          {/* Info Message */}
          <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Zap className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            <p>
              Extension will be added to your current booking. You can pay at the end of rental period.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            End Rental
          </Button>
          <Button onClick={handleExtend} className="gap-2">
            <Plus className="w-4 h-4" />
            Extend Rental
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
