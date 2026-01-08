import React, { useEffect } from 'react';
import { Trash2, MapPin, Clock, Zap, Fuel, Truck, AlertCircle, Plus } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export interface GeneratorConfig {
  id: string;
  size: string;
  quantity: number;
  location: string;
  startTime: string;
  endTime: string;
  shifts: number;
  hasExtraShift: boolean;
  hasStandby: boolean;
  standbySize?: string;
  includeTransport: boolean;
  includeFuel: boolean;
  notes: string;
}

interface GeneratorConfigCardProps {
  config: GeneratorConfig;
  index: number;
  onUpdate: (updates: Partial<GeneratorConfig>) => void;
  onRemove: () => void;
}

const GENERATOR_SIZES = [
  { value: '25kva', label: '25 kVA', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' },
  { value: '62kva', label: '62 kVA', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' },
  { value: '82kva', label: '82 kVA', color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400' },
  { value: '125kva', label: '125 kVA', color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' },
  { value: '180kva', label: '180 kVA', color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' },
  { value: '250kva', label: '250 kVA', color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400' },
];

export function GeneratorConfigCard({ config, index, onUpdate, onRemove }: GeneratorConfigCardProps) {
  
  // Calculate end time based on start time (6-hour shift)
  useEffect(() => {
    if (config.startTime) {
      const [hours, minutes] = config.startTime.split(':').map(Number);
      const startDate = new Date();
      startDate.setHours(hours, minutes, 0, 0);
      
      const endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000); // Add 6 hours
      const endTime = `${endDate.getHours().toString().padStart(2, '0')}:${endDate.getMinutes().toString().padStart(2, '0')}`;
      
      onUpdate({ endTime });
    }
  }, [config.startTime]);

  const selectedSizeInfo = GENERATOR_SIZES.find(s => s.value === config.size);

  return (
    <Card className="p-6 border-2 border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-colors">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h4 className="text-gray-900 dark:text-white">
                Generator #{index + 1}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Configure booking details
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>

        {/* Main Configuration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Generator Size */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
              Generator Size *
            </label>
            <select
              value={config.size}
              onChange={(e) => onUpdate({ size: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all min-h-[44px]"
            >
              <option value="">Select size</option>
              {GENERATOR_SIZES.map(size => (
                <option key={size.value} value={size.value}>
                  {size.label}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
              Quantity *
            </label>
            <input
              type="number"
              min="1"
              value={config.quantity}
              onChange={(e) => onUpdate({ quantity: parseInt(e.target.value) || 1 })}
              className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all min-h-[44px]"
            />
          </div>

          {/* Location */}
          <div className="md:col-span-2 lg:col-span-1">
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
              Location *
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none z-10" />
              <input
                type="text"
                value={config.location}
                onChange={(e) => onUpdate({ location: e.target.value })}
                placeholder="Enter site location"
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all min-h-[44px]"
              />
            </div>
          </div>

          {/* Start Time */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
              Start Time *
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none z-10" />
              <input
                type="time"
                value={config.startTime}
                onChange={(e) => onUpdate({ startTime: e.target.value })}
                onClick={(e) => {
                  try {
                    e.currentTarget.showPicker?.();
                  } catch (error) {
                    // Silently fail if showPicker() is not available or blocked by security policy
                    // The input will still work with native click behavior
                  }
                }}
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all cursor-pointer min-h-[44px]"
                style={{
                  colorScheme: 'light dark'
                }}
              />
            </div>
          </div>

          {/* End Time (Auto-calculated) */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
              End Time (6-hour shift)
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-emerald-500 pointer-events-none z-10" />
              <input
                type="time"
                value={config.endTime}
                disabled
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg cursor-not-allowed min-h-[44px]"
                style={{
                  colorScheme: 'light dark'
                }}
              />
            </div>
          </div>

          {/* Number of Shifts */}
          <div>
            <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
              Number of Shifts
            </label>
            <input
              type="number"
              min="1"
              value={config.shifts}
              onChange={(e) => onUpdate({ shifts: parseInt(e.target.value) || 1 })}
              className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all min-h-[44px]"
            />
          </div>
        </div>

        {/* Shift Info Badge */}
        {config.shifts > 1 && (
          <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm text-blue-700 dark:text-blue-300">
              Total duration: {config.shifts * 6} hours ({config.shifts} × 6-hour shifts)
            </span>
          </div>
        )}

        {/* Toggles Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Standby Generator */}
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                <div>
                  <div className="text-sm text-gray-900 dark:text-white">Standby Generator</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Backup unit on-site</div>
                </div>
              </div>
              <button
                onClick={() => onUpdate({ hasStandby: !config.hasStandby })}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  config.hasStandby ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    config.hasStandby ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                ></div>
              </button>
            </div>
            
            {/* Standby Size Selector - Only shown when standby is enabled */}
            {config.hasStandby && (
              <div>
                <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                  Standby Generator Size *
                </label>
                <select
                  value={config.standbySize || ''}
                  onChange={(e) => onUpdate({ standbySize: e.target.value })}
                  className="w-full px-3 py-2 border border-yellow-300 dark:border-yellow-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 outline-none transition-all"
                >
                  <option value="">Select standby size</option>
                  {GENERATOR_SIZES.map(size => (
                    <option key={size.value} value={size.value}>
                      {size.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Extra Shift */}
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Plus className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              <div>
                <div className="text-sm text-gray-900 dark:text-white">Extra Shift Ready</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Pre-book extension</div>
              </div>
            </div>
            <button
              onClick={() => {
                const newValue = !config.hasExtraShift;
                onUpdate({ 
                  hasExtraShift: newValue,
                  shifts: newValue ? config.shifts + 1 : Math.max(1, config.shifts - 1)
                });
              }}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                config.hasExtraShift ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  config.hasExtraShift ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              ></div>
            </button>
          </div>

          {/* Transport */}
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div>
                <div className="text-sm text-gray-900 dark:text-white">Include Transport</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Delivery & pickup</div>
              </div>
            </div>
            <button
              onClick={() => onUpdate({ includeTransport: !config.includeTransport })}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                config.includeTransport ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  config.includeTransport ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              ></div>
            </button>
          </div>

          {/* Fuel */}
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Fuel className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              <div>
                <div className="text-sm text-gray-900 dark:text-white">Include Fuel</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Full tank service</div>
              </div>
            </div>
            <button
              onClick={() => onUpdate({ includeFuel: !config.includeFuel })}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                config.includeFuel ? 'bg-emerald-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  config.includeFuel ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              ></div>
            </button>
          </div>
        </div>

        {/* Size Badge Display */}
        {selectedSizeInfo && (
          <div className="flex items-center gap-2">
            <Badge className={selectedSizeInfo.color}>
              {selectedSizeInfo.label}
            </Badge>
            {config.hasStandby && (
              <Badge className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400">
                + Standby
              </Badge>
            )}
            {config.shifts > 1 && (
              <Badge className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400">
                {config.shifts} Shifts
              </Badge>
            )}
          </div>
        )}

        {/* Notes */}
        <div>
          <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
            Additional Notes (Optional)
          </label>
          <textarea
            value={config.notes}
            onChange={(e) => onUpdate({ notes: e.target.value })}
            placeholder="Add any special instructions or requirements..."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none"
          />
        </div>
      </div>
    </Card>
  );
}