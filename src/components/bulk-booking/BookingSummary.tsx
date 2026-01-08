import React from 'react';
import { Zap, MapPin, Clock, DollarSign, Fuel, Truck } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { GeneratorConfig } from './GeneratorConfigCard';

interface BookingSummaryProps {
  generators: GeneratorConfig[];
  date: Date;
}

const GENERATOR_PRICES = {
  '25kva': 1500,
  '62kva': 2500,
  '82kva': 3500,
  '125kva': 4500,
  '180kva': 6000,
  '250kva': 8000,
};

const TRANSPORT_COST = 800;
const FUEL_COST_PER_SHIFT = 500;
const STANDBY_COST = 1000;

export function BookingSummary({ generators, date }: BookingSummaryProps) {
  const calculateTotal = () => {
    let total = 0;

    generators.forEach(gen => {
      const basePrice = GENERATOR_PRICES[gen.size as keyof typeof GENERATOR_PRICES] || 0;
      
      // Generator cost × shifts × quantity
      total += basePrice * gen.shifts * gen.quantity;

      // Transport
      if (gen.includeTransport) {
        total += TRANSPORT_COST * gen.quantity;
      }

      // Fuel
      if (gen.includeFuel) {
        total += FUEL_COST_PER_SHIFT * gen.shifts * gen.quantity;
      }

      // Standby
      if (gen.hasStandby) {
        total += STANDBY_COST * gen.quantity;
      }
    });

    return total;
  };

  const getTotalShifts = () => {
    return generators.reduce((sum, gen) => sum + gen.shifts, 0);
  };

  const getTotalQuantity = () => {
    return generators.reduce((sum, gen) => sum + gen.quantity, 0);
  };

  const getStandbyCount = () => {
    return generators.filter(gen => gen.hasStandby).reduce((sum, gen) => sum + gen.quantity, 0);
  };

  if (generators.length === 0) return null;

  return (
    <Card className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border-2 border-emerald-200 dark:border-emerald-800">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-lg text-gray-900 dark:text-white">
            Booking Summary for {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </h4>
          <Badge className="bg-emerald-600 text-white">
            {generators.length} Config{generators.length > 1 ? 's' : ''}
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Generators</span>
            </div>
            <div className="text-2xl text-gray-900 dark:text-white">
              {getTotalQuantity()}
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Total Shifts</span>
            </div>
            <div className="text-2xl text-gray-900 dark:text-white">
              {getTotalShifts()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              {getTotalShifts() * 6} hours
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-yellow-200 dark:border-yellow-800">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Standby</span>
            </div>
            <div className="text-2xl text-gray-900 dark:text-white">
              {getStandbyCount()}
            </div>
          </div>

          <div className="p-4 bg-white dark:bg-gray-900 rounded-lg border border-emerald-200 dark:border-emerald-800">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Estimated</span>
            </div>
            <div className="text-2xl text-gray-900 dark:text-white">
              ₹{calculateTotal().toLocaleString()}
            </div>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="pt-4 border-t border-emerald-200 dark:border-emerald-800">
          <h5 className="text-sm text-gray-700 dark:text-gray-300 mb-3">Configuration Details</h5>
          <div className="space-y-2">
            {generators.map((gen, idx) => (
              <div 
                key={gen.id}
                className="flex items-center justify-between p-3 bg-white dark:bg-gray-900 rounded-lg text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="text-gray-600 dark:text-gray-400">#{idx + 1}</span>
                  <div>
                    <div className="text-gray-900 dark:text-white">
                      {gen.size.toUpperCase()} × {gen.quantity}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 mt-1">
                      <MapPin className="w-3 h-3" />
                      {gen.location}
                    </div>
                    {gen.hasStandby && gen.standbySize && (
                      <div className="text-xs text-yellow-600 dark:text-yellow-400 mt-1">
                        Standby: {gen.standbySize.toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {gen.shifts} shift{gen.shifts > 1 ? 's' : ''}
                  </Badge>
                  {gen.hasStandby && (
                    <Badge className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs">
                      Standby
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What's Included */}
        <div className="pt-4 border-t border-emerald-200 dark:border-emerald-800">
          <h5 className="text-sm text-gray-700 dark:text-gray-300 mb-3">Included Services</h5>
          <div className="flex flex-wrap gap-2">
            {generators.some(g => g.includeTransport) && (
              <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-900 rounded-lg text-sm">
                <Truck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="text-gray-700 dark:text-gray-300">Transport</span>
              </div>
            )}
            {generators.some(g => g.includeFuel) && (
              <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-900 rounded-lg text-sm">
                <Fuel className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                <span className="text-gray-700 dark:text-gray-300">Fuel Service</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}