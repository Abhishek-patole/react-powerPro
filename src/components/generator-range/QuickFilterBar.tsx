import React, { useState } from 'react';
import { Filter, Zap, Building2, Home, Factory, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

const capacityRanges = [
  { label: 'All Capacities', value: 'all' },
  { label: '5-30 kVA', value: '5-30' },
  { label: '30-65 kVA', value: '30-65' },
  { label: '65-125 kVA', value: '65-125' },
  { label: '125-300 kVA', value: '125-300' },
];

const useCases = [
  { label: 'All', value: 'all', icon: Zap },
  { label: 'Residential', value: 'residential', icon: Home },
  { label: 'Commercial', value: 'commercial', icon: Building2 },
  { label: 'Industrial', value: 'industrial', icon: Factory },
];

const fuelTypes = [
  { label: 'All Fuels', value: 'all' },
  { label: 'Diesel', value: 'diesel' },
];

export default function QuickFilterBar() {
  const [selectedCapacity, setSelectedCapacity] = useState('all');
  const [selectedUseCase, setSelectedUseCase] = useState('all');
  const [selectedFuel, setSelectedFuel] = useState('all');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleReset = () => {
    setSelectedCapacity('all');
    setSelectedUseCase('all');
    setSelectedFuel('all');
  };

  const activeFiltersCount = [selectedCapacity, selectedUseCase, selectedFuel].filter(f => f !== 'all').length;

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30 backdrop-blur-lg bg-white/95 dark:bg-gray-900/95 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Left Section: Filter Header + Advanced Filters Toggle */}
          <div className="flex items-center gap-6">
            {/* Filter Header */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <Filter className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <h3 className="text-gray-900 dark:text-white">Quick Filters</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {activeFiltersCount > 0 ? `${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''} active` : 'Find your perfect generator'}
                </p>
              </div>
            </div>

            {/* Advanced Filters Toggle */}
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
            >
              <span>Advanced Filters</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Use Case Filter - Icon Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">Use Case:</span>
            {useCases.map((useCase) => {
              const Icon = useCase.icon;
              return (
                <motion.button
                  key={useCase.value}
                  onClick={() => setSelectedUseCase(useCase.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                    selectedUseCase === useCase.value
                      ? 'bg-emerald-600 dark:bg-emerald-500 text-white border-emerald-600 dark:border-emerald-500 shadow-md'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:border-emerald-400 dark:hover:border-emerald-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{useCase.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Advanced Filters Panel */}
        <motion.div
          initial={false}
          animate={{
            height: showAdvanced ? 'auto' : 0,
            opacity: showAdvanced ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="pt-6 mt-6 border-t border-gray-200 dark:border-gray-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Capacity Range */}
            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Capacity Range
              </label>
              <select
                value={selectedCapacity}
                onChange={(e) => setSelectedCapacity(e.target.value)}
                className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors"
              >
                {capacityRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Fuel Type */}
            <div>
              <label className="block text-sm text-gray-700 dark:text-gray-300 mb-2">
                Fuel Type
              </label>
              <select
                value={selectedFuel}
                onChange={(e) => setSelectedFuel(e.target.value)}
                className="w-full px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-colors"
              >
                {fuelTypes.map((fuel) => (
                  <option key={fuel.value} value={fuel.value}>
                    {fuel.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
              <button
                onClick={handleReset}
                className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}