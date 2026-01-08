import React, { useState } from 'react';
import { Check, X, Zap, Fuel, Clock, Shield, ArrowRight, Plus, Trash2, RefreshCw, LayoutGrid, Search, Filter, XCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Generator type definition
interface Generator {
  id: number;
  capacity: string;
  title: string;
  pricePerDay: string;
  gradient: string;
  popular?: boolean;
  category: 'residential' | 'commercial' | 'industrial';
  available: boolean;
  features: {
    runtime: string;
    fuelType: string;
    noiseLevel: string;
    warranty: string;
    installation: string;
    monitoring: boolean;
    maintenance: string;
    support: string;
    tankCapacity?: string;
    emissions?: string;
    dimensions?: string;
    weight?: string;
  };
}

// All available generators (pool to select from)
const allGenerators: Generator[] = [
  {
    id: 1,
    capacity: '5 kVA',
    title: 'Entry Series',
    pricePerDay: '₹800',
    gradient: 'from-blue-500 to-cyan-500',
    category: 'residential',
    available: true,
    features: {
      runtime: '8-10 hours',
      fuelType: 'Diesel',
      noiseLevel: '65 dB',
      warranty: '1 Year',
      installation: 'Basic',
      monitoring: false,
      maintenance: 'Standard',
      support: '12/5',
      tankCapacity: '15L',
      emissions: 'Stage II',
      dimensions: '750×550×600 mm',
      weight: '95 kg',
    }
  },
  {
    id: 2,
    capacity: '10 kVA',
    title: 'Compact Series',
    pricePerDay: '₹1,400',
    gradient: 'from-cyan-500 to-blue-500',
    category: 'residential',
    available: true,
    features: {
      runtime: '10-12 hours',
      fuelType: 'Diesel',
      noiseLevel: '68 dB',
      warranty: '1.5 Years',
      installation: 'Basic',
      monitoring: false,
      maintenance: 'Standard',
      support: '12/6',
      tankCapacity: '25L',
      emissions: 'Stage II',
      dimensions: '850×600×650 mm',
      weight: '145 kg',
    }
  },
  {
    id: 3,
    capacity: '30 kVA',
    title: 'Mid-Range Series',
    pricePerDay: '₹2,500',
    gradient: 'from-emerald-500 to-teal-500',
    popular: true,
    category: 'commercial',
    available: true,
    features: {
      runtime: '12-15 hours',
      fuelType: 'Diesel',
      noiseLevel: '70 dB',
      warranty: '2 Years',
      installation: 'Professional',
      monitoring: true,
      maintenance: 'Premium',
      support: '24/7',
      tankCapacity: '75L',
      emissions: 'Stage IIIA',
      dimensions: '1200×750×950 mm',
      weight: '385 kg',
    }
  },
  {
    id: 4,
    capacity: '62.5 kVA',
    title: 'Commercial Series',
    pricePerDay: '₹4,800',
    gradient: 'from-teal-500 to-emerald-600',
    category: 'commercial',
    available: true,
    features: {
      runtime: '15-18 hours',
      fuelType: 'Diesel',
      noiseLevel: '72 dB',
      warranty: '2.5 Years',
      installation: 'Professional+',
      monitoring: true,
      maintenance: 'Premium',
      support: '24/7',
      tankCapacity: '150L',
      emissions: 'Stage IIIA',
      dimensions: '1650×850×1150 mm',
      weight: '725 kg',
    }
  },
  {
    id: 5,
    capacity: '125 kVA',
    title: 'Industrial Series',
    pricePerDay: '₹8,500',
    gradient: 'from-purple-500 to-pink-500',
    category: 'industrial',
    available: true,
    features: {
      runtime: '24+ hours',
      fuelType: 'Diesel',
      noiseLevel: '75 dB',
      warranty: '3 Years',
      installation: 'Full Setup',
      monitoring: true,
      maintenance: 'Premium+',
      support: '24/7 Priority',
      tankCapacity: '300L',
      emissions: 'Stage IV',
      dimensions: '2100×1050×1350 mm',
      weight: '1250 kg',
    }
  },
  {
    id: 6,
    capacity: '250 kVA',
    title: 'Heavy Industrial',
    pricePerDay: '₹15,000',
    gradient: 'from-pink-500 to-rose-600',
    category: 'industrial',
    available: true,
    features: {
      runtime: '24+ hours',
      fuelType: 'Diesel',
      noiseLevel: '78 dB',
      warranty: '4 Years',
      installation: 'Full Setup+',
      monitoring: true,
      maintenance: 'Enterprise',
      support: '24/7 Dedicated',
      tankCapacity: '500L',
      emissions: 'Stage V',
      dimensions: '2800×1250×1650 mm',
      weight: '2450 kg',
    }
  },
  {
    id: 7,
    capacity: '15 kVA',
    title: 'Home Pro Series',
    pricePerDay: '₹1,800',
    gradient: 'from-indigo-500 to-purple-500',
    category: 'residential',
    available: false,
    features: {
      runtime: '10-12 hours',
      fuelType: 'Diesel',
      noiseLevel: '67 dB',
      warranty: '2 Years',
      installation: 'Professional',
      monitoring: false,
      maintenance: 'Standard+',
      support: '12/7',
      tankCapacity: '35L',
      emissions: 'Stage II',
      dimensions: '950×650×750 mm',
      weight: '195 kg',
    }
  },
];

const comparisonRows = [
  { id: 'runtime', label: 'Runtime', icon: Clock, key: 'runtime' },
  { id: 'fuel', label: 'Fuel Type', icon: Fuel, key: 'fuelType' },
  { id: 'noise', label: 'Noise Level', icon: Zap, key: 'noiseLevel' },
  { id: 'tank', label: 'Tank Capacity', icon: Fuel, key: 'tankCapacity' },
  { id: 'warranty', label: 'Warranty', icon: Shield, key: 'warranty' },
  { id: 'installation', label: 'Installation', icon: Check, key: 'installation' },
  { id: 'monitoring', label: 'Remote Monitoring', icon: Zap, key: 'monitoring' },
  { id: 'maintenance', label: 'Maintenance Plan', icon: Check, key: 'maintenance' },
  { id: 'support', label: 'Support', icon: Check, key: 'support' },
  { id: 'emissions', label: 'Emission Rating', icon: Shield, key: 'emissions' },
  { id: 'dimensions', label: 'Dimensions', icon: LayoutGrid, key: 'dimensions' },
  { id: 'weight', label: 'Weight', icon: LayoutGrid, key: 'weight' },
];

export default function CompareGenerators() {
  // State management
  const [selectedGenerators, setSelectedGenerators] = useState<(number | null)[]>([null, null, null]);
  const [highlightDifferences, setHighlightDifferences] = useState(false);
  const [hideSimilar, setHideSimilar] = useState(false);
  const [showReplaceModal, setShowReplaceModal] = useState(false);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showClearAllModal, setShowClearAllModal] = useState(false);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Helper functions
  const getGenerator = (id: number | null) => {
    if (!id) return null;
    return allGenerators.find(g => g.id === id) || null;
  };

  const addGenerator = (generatorId: number, slotIndex?: number) => {
    const newSelected = [...selectedGenerators];
    
    if (slotIndex !== undefined) {
      // Replace specific slot
      newSelected[slotIndex] = generatorId;
    } else {
      // Add to first available slot
      const emptyIndex = newSelected.findIndex(id => id === null);
      if (emptyIndex !== -1) {
        newSelected[emptyIndex] = generatorId;
      }
    }
    
    setSelectedGenerators(newSelected);
    setShowReplaceModal(false);
  };

  const removeGenerator = (slotIndex: number) => {
    const newSelected = [...selectedGenerators];
    newSelected[slotIndex] = null;
    setSelectedGenerators(newSelected);
    setShowRemoveModal(false);
    setActiveSlot(null);
  };

  const clearAll = () => {
    setSelectedGenerators([null, null, null]);
    setShowClearAllModal(false);
  };

  const handleReplace = (slotIndex: number) => {
    setActiveSlot(slotIndex);
    setShowReplaceModal(true);
  };

  const handleRemove = (slotIndex: number) => {
    setActiveSlot(slotIndex);
    setShowRemoveModal(true);
  };

  // Get filtered generators for modal
  const filteredGenerators = allGenerators.filter(gen => {
    const matchesSearch = gen.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         gen.capacity.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || gen.category === selectedCategory;
    const notAlreadySelected = !selectedGenerators.includes(gen.id);
    return matchesSearch && matchesCategory && notAlreadySelected;
  });

  // Count selected generators
  const selectedCount = selectedGenerators.filter(id => id !== null).length;
  const activeGenerators = selectedGenerators
    .map(id => getGenerator(id))
    .filter((gen): gen is Generator => gen !== null);

  // Check if values are different for highlighting
  const isDifferent = (key: string) => {
    if (activeGenerators.length < 2) return false;
    const values = activeGenerators.map(g => g.features[key as keyof typeof g.features]);
    return !values.every(v => v === values[0]);
  };

  // Check for incompatible categories
  const hasIncompatibleCategories = () => {
    if (activeGenerators.length < 2) return false;
    const categories = activeGenerators.map(g => g.category);
    return new Set(categories).size > 1;
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F9FB] dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl text-[#0F2346] dark:text-white mb-3 font-bold">Compare Generators</h2>
            <p className="text-[#6B7280] dark:text-gray-400 text-lg">
              Select generators to compare specs, features, rental plans, and compatibility
            </p>
          </motion.div>
        </div>

        {/* Incompatibility Warning */}
        <AnimatePresence>
          {hasIncompatibleCategories() && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  <span className="font-semibold">Category Mismatch:</span> These generators are from different categories (residential, commercial, industrial). Comparison may not be optimal.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls - Only show when at least 2 generators selected */}
        {selectedCount >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center gap-4 flex-wrap">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={highlightDifferences}
                    onChange={(e) => setHighlightDifferences(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer-checked:bg-emerald-600 dark:peer-checked:bg-emerald-500 transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5 shadow-sm"></div>
                </div>
                <span className="text-sm text-[#0F2346] dark:text-white">Highlight Differences</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={hideSimilar}
                    onChange={(e) => setHideSimilar(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer-checked:bg-emerald-600 dark:peer-checked:bg-emerald-500 transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5 shadow-sm"></div>
                </div>
                <span className="text-sm text-[#0F2346] dark:text-white">Hide Similar Values</span>
              </label>
            </div>

            <button
              onClick={() => setShowClearAllModal(true)}
              className="px-4 py-2 text-sm text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          </motion.div>
        )}

        {/* Main Comparison Area */}
        {selectedCount === 0 ? (
          // Empty State
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600 p-12 sm:p-16 text-center"
          >
            <div className="max-w-2xl mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 rounded-2xl flex items-center justify-center">
                <LayoutGrid className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
              </div>
              
              <h3 className="text-2xl sm:text-3xl text-[#0F2346] dark:text-white mb-3 font-bold">
                Compare Generators
              </h3>
              <p className="text-[#6B7280] dark:text-gray-400 mb-8 text-base sm:text-lg">
                Select generators to compare specs, features, rental plans, and compatibility.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[0, 1, 2].map((index) => (
                  <motion.button
                    key={index}
                    onClick={() => {
                      setActiveSlot(index);
                      setShowReplaceModal(true);
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-emerald-500 dark:hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all group"
                  >
                    <Plus className="w-8 h-8 mx-auto mb-2 text-gray-400 dark:text-gray-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                    <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      Add Generator {index + 1}
                    </p>
                  </motion.button>
                ))}
              </div>

              <button
                onClick={() => {
                  setActiveSlot(0);
                  setShowReplaceModal(true);
                }}
                className="px-8 py-4 bg-[#1C4E8E] text-white rounded-xl hover:bg-[#163d71] transition-colors inline-flex items-center gap-2 shadow-lg shadow-blue-900/20"
              >
                <LayoutGrid className="w-5 h-5" />
                Browse Generators
              </button>
            </div>
          </motion.div>
        ) : selectedCount === 1 ? (
          // One Generator State
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {selectedGenerators.map((genId, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {genId ? (
                  <GeneratorCard
                    generator={getGenerator(genId)!}
                    onReplace={() => handleReplace(index)}
                    onRemove={() => handleRemove(index)}
                  />
                ) : (
                  <EmptySlot
                    index={index}
                    onClick={() => {
                      setActiveSlot(index);
                      setShowReplaceModal(true);
                    }}
                  />
                )}
              </motion.div>
            ))}
            
            {/* Message */}
            <div className="col-span-full mt-4 text-center">
              <p className="text-[#6B7280] dark:text-gray-400">
                Add one more generator to start comparison
              </p>
            </div>
          </div>
        ) : (
          // Two or Three Generators - Comparison Table
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="overflow-x-auto -mx-4 sm:mx-0"
          >
            <div className="inline-block min-w-full align-middle px-4 sm:px-0">
              <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  {/* Headers */}
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-4 sm:px-6 py-4 text-left text-sm text-[#0F2346] dark:text-white w-32 sm:w-48 sticky left-0 bg-gray-50 dark:bg-gray-800 z-10">
                        Features
                      </th>
                      {selectedGenerators.map((genId, index) => {
                        const generator = getGenerator(genId);
                        return (
                          <th key={index} className="px-4 sm:px-6 py-4 text-center min-w-[200px] sm:min-w-[240px]">
                            {generator ? (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative"
                              >
                                {generator.popular && (
                                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-20">
                                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs rounded-full shadow-lg whitespace-nowrap">
                                      Most Popular
                                    </span>
                                  </div>
                                )}
                                
                                {!generator.available && (
                                  <div className="absolute -top-2 right-2 z-20">
                                    <span className="inline-block px-2 py-1 bg-red-500 text-white text-xs rounded-full shadow-lg">
                                      Unavailable
                                    </span>
                                  </div>
                                )}

                                <div className={`bg-gradient-to-br ${generator.gradient} p-[2px] rounded-xl`}>
                                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4">
                                    <div className="text-xl sm:text-2xl text-[#0F2346] dark:text-white mb-1">
                                      {generator.capacity}
                                    </div>
                                    <div className="text-xs sm:text-sm text-[#6B7280] dark:text-gray-400 mb-3">
                                      {generator.title}
                                    </div>
                                    <div className="text-lg sm:text-xl text-emerald-600 dark:text-emerald-400 mb-4">
                                      {generator.pricePerDay}
                                      <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">/day</span>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2">
                                      <button
                                        onClick={() => handleReplace(index)}
                                        className="flex-1 px-2 py-1.5 text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-1"
                                      >
                                        <RefreshCw className="w-3 h-3" />
                                        <span className="hidden sm:inline">Replace</span>
                                      </button>
                                      <button
                                        onClick={() => handleRemove(index)}
                                        className="flex-1 px-2 py-1.5 text-xs bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center gap-1"
                                      >
                                        <X className="w-3 h-3" />
                                        <span className="hidden sm:inline">Remove</span>
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            ) : (
                              <motion.button
                                onClick={() => {
                                  setActiveSlot(index);
                                  setShowReplaceModal(true);
                                }}
                                whileHover={{ scale: 1.02 }}
                                className="w-full p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-emerald-500 dark:hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all"
                              >
                                <Plus className="w-8 h-8 mx-auto mb-2 text-gray-400 dark:text-gray-500" />
                                <p className="text-sm text-gray-600 dark:text-gray-400">Add Generator</p>
                              </motion.button>
                            )}
                          </th>
                        );
                      })}
                    </tr>
                  </thead>

                  {/* Body */}
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {comparisonRows.map((row, rowIndex) => {
                      const Icon = row.icon;
                      const different = isDifferent(row.key);
                      const shouldShow = !hideSimilar || different;

                      if (!shouldShow) return null;

                      return (
                        <motion.tr
                          key={row.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: rowIndex * 0.03 }}
                          className={`hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                            highlightDifferences && different ? 'bg-amber-50 dark:bg-amber-900/10' : ''
                          }`}
                        >
                          <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-[#0F2346] dark:text-white sticky left-0 bg-white dark:bg-gray-900 z-10">
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                              <span className="truncate">{row.label}</span>
                            </div>
                          </td>
                          {selectedGenerators.map((genId, index) => {
                            const generator = getGenerator(genId);
                            if (!generator) {
                              return (
                                <td key={index} className="px-4 sm:px-6 py-4 text-center">
                                  <span className="text-gray-400 dark:text-gray-600">—</span>
                                </td>
                              );
                            }
                            
                            const value = generator.features[row.key as keyof typeof generator.features];
                            const isAvailable = generator.available;
                            
                            return (
                              <td key={index} className="px-4 sm:px-6 py-4 text-center text-xs sm:text-sm">
                                {!isAvailable && row.id !== 'runtime' ? (
                                  <span className="text-gray-400 dark:text-gray-600">—</span>
                                ) : typeof value === 'boolean' ? (
                                  value ? (
                                    <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mx-auto" />
                                  ) : (
                                    <X className="w-5 h-5 text-gray-400 dark:text-gray-600 mx-auto" />
                                  )
                                ) : value ? (
                                  <span className="text-[#6B7280] dark:text-gray-300">{value}</span>
                                ) : (
                                  <span className="text-gray-400 dark:text-gray-600">—</span>
                                )}
                              </td>
                            );
                          })}
                        </motion.tr>
                      );
                    })}
                  </tbody>

                  {/* Footer with CTAs */}
                  <tfoot className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <td className="px-4 sm:px-6 py-4 sticky left-0 bg-gray-50 dark:bg-gray-800"></td>
                      {selectedGenerators.map((genId, index) => {
                        const generator = getGenerator(genId);
                        return (
                          <td key={index} className="px-4 sm:px-6 py-4">
                            {generator && (
                              <div className="space-y-2">
                                <button 
                                  disabled={!generator.available}
                                  className={`w-full py-2 sm:py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 group text-sm sm:text-base ${
                                    generator.available
                                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-900/20'
                                      : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
                                  }`}
                                >
                                  <span>{generator.available ? 'Book Now' : 'Unavailable'}</span>
                                  {generator.available && (
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                  )}
                                </button>
                                {!generator.available && (
                                  <button
                                    onClick={() => handleReplace(index)}
                                    className="w-full py-2 text-xs sm:text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                                  >
                                    Find Alternative
                                  </button>
                                )}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Help Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-[#6B7280] dark:text-gray-400 mb-4">
            Need help choosing the right generator?
          </p>
          <button className="px-6 py-3 border-2 border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-600 dark:hover:bg-emerald-400 hover:text-white dark:hover:text-gray-900 transition-colors">
            Talk to an Expert
          </button>
        </motion.div>

        {/* Replace Modal */}
        <AnimatePresence>
          {showReplaceModal && (
            <Modal onClose={() => setShowReplaceModal(false)} title="Select Generator">
              <div className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by capacity or model..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-[#0F2346] dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Category Filter */}
                <div className="flex gap-2 flex-wrap">
                  {['all', 'residential', 'commercial', 'industrial'].map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg text-sm capitalize transition-all ${
                        selectedCategory === category
                          ? 'bg-emerald-600 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Generator List */}
                <div className="max-h-96 overflow-y-auto space-y-3 pr-2">
                  {filteredGenerators.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      No generators found
                    </div>
                  ) : (
                    filteredGenerators.map((gen) => (
                      <motion.button
                        key={gen.id}
                        onClick={() => addGenerator(gen.id, activeSlot ?? undefined)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={!gen.available}
                        className={`w-full p-4 border rounded-xl text-left transition-all ${
                          gen.available
                            ? 'border-gray-200 dark:border-gray-700 hover:border-emerald-500 dark:hover:border-emerald-400 bg-white dark:bg-gray-800'
                            : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-lg text-[#0F2346] dark:text-white">{gen.capacity}</span>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                gen.category === 'residential' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300' :
                                gen.category === 'commercial' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' :
                                'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                              }`}>
                                {gen.category}
                              </span>
                              {!gen.available && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300">
                                  Unavailable
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-[#6B7280] dark:text-gray-400">{gen.title}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg text-emerald-600 dark:text-emerald-400">{gen.pricePerDay}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">/day</p>
                          </div>
                        </div>
                      </motion.button>
                    ))
                  )}
                </div>
              </div>
            </Modal>
          )}
        </AnimatePresence>

        {/* Remove Modal */}
        <AnimatePresence>
          {showRemoveModal && activeSlot !== null && (
            <ConfirmModal
              title="Remove Generator"
              message="Are you sure you want to remove this generator from comparison?"
              onConfirm={() => removeGenerator(activeSlot)}
              onCancel={() => {
                setShowRemoveModal(false);
                setActiveSlot(null);
              }}
              confirmText="Remove"
              confirmStyle="danger"
            />
          )}
        </AnimatePresence>

        {/* Clear All Modal */}
        <AnimatePresence>
          {showClearAllModal && (
            <ConfirmModal
              title="Clear All Generators"
              message="Are you sure you want to clear all compared generators?"
              onConfirm={clearAll}
              onCancel={() => setShowClearAllModal(false)}
              confirmText="Clear All"
              confirmStyle="danger"
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// Generator Card Component
function GeneratorCard({ 
  generator, 
  onReplace, 
  onRemove 
}: { 
  generator: Generator; 
  onReplace: () => void; 
  onRemove: () => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="relative bg-white dark:bg-gray-800 rounded-xl border-2 border-gray-200 dark:border-gray-700 p-6 shadow-lg"
    >
      {generator.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-block px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs rounded-full shadow-lg">
            Most Popular
          </span>
        </div>
      )}

      <div className={`bg-gradient-to-br ${generator.gradient} p-[2px] rounded-xl mb-4`}>
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6">
          <div className="text-3xl text-[#0F2346] dark:text-white mb-2">
            {generator.capacity}
          </div>
          <div className="text-sm text-[#6B7280] dark:text-gray-400 mb-4">
            {generator.title}
          </div>
          <div className="text-2xl text-emerald-600 dark:text-emerald-400">
            {generator.pricePerDay}
            <span className="text-sm text-gray-500 dark:text-gray-400">/day</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#6B7280] dark:text-gray-400">Runtime:</span>
          <span className="text-[#0F2346] dark:text-white">{generator.features.runtime}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#6B7280] dark:text-gray-400">Fuel Type:</span>
          <span className="text-[#0F2346] dark:text-white">{generator.features.fuelType}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#6B7280] dark:text-gray-400">Warranty:</span>
          <span className="text-[#0F2346] dark:text-white">{generator.features.warranty}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onReplace}
          className="flex-1 px-3 py-2 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Replace
        </button>
        <button
          onClick={onRemove}
          className="flex-1 px-3 py-2 text-sm bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center gap-2"
        >
          <X className="w-4 h-4" />
          Remove
        </button>
      </div>
    </motion.div>
  );
}

// Empty Slot Component
function EmptySlot({ index, onClick }: { index: number; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full h-full min-h-[300px] p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl hover:border-emerald-500 dark:hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-all group"
    >
      <Plus className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
      <p className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
        Add Generator {index + 1}
      </p>
    </motion.button>
  );
}

// Modal Component
function Modal({ 
  children, 
  onClose, 
  title 
}: { 
  children: React.ReactNode; 
  onClose: () => void;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl text-[#0F2346] dark:text-white">{title}</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <XCircle className="w-6 h-6 text-gray-500 dark:text-gray-400" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

// Confirm Modal Component
function ConfirmModal({
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  confirmStyle = 'primary'
}: {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  confirmStyle?: 'primary' | 'danger';
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6"
      >
        <h3 className="text-xl text-[#0F2346] dark:text-white mb-3">{title}</h3>
        <p className="text-[#6B7280] dark:text-gray-400 mb-6">{message}</p>
        
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 px-4 py-3 rounded-xl transition-colors ${
              confirmStyle === 'danger'
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}