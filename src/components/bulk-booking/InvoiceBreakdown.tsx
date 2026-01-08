import React, { useState } from 'react';
import { FileText, Download, Calendar, Zap, MapPin, Clock, DollarSign, CreditCard, AlertCircle, ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { GeneratorConfig } from './GeneratorConfigCard';

interface DateBooking {
  date: Date;
  generators: GeneratorConfig[];
  isExpanded: boolean;
}

interface InvoiceBreakdownProps {
  dateBookings: DateBooking[];
  onConfirm: (paymentOption: 'now' | 'later') => void;
  onBack: () => void;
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

export function InvoiceBreakdown({ dateBookings, onConfirm, onBack }: InvoiceBreakdownProps) {
  const [selectedPayment, setSelectedPayment] = useState<'now' | 'later' | null>(null);

  const calculateDateTotal = (generators: GeneratorConfig[]) => {
    let total = 0;

    generators.forEach(gen => {
      const basePrice = GENERATOR_PRICES[gen.size as keyof typeof GENERATOR_PRICES] || 0;
      total += basePrice * gen.shifts * gen.quantity;

      if (gen.includeTransport) {
        total += TRANSPORT_COST * gen.quantity;
      }

      if (gen.includeFuel) {
        total += FUEL_COST_PER_SHIFT * gen.shifts * gen.quantity;
      }

      if (gen.hasStandby) {
        total += STANDBY_COST * gen.quantity;
      }
    });

    return total;
  };

  const getGrandTotal = () => {
    return dateBookings.reduce((sum, db) => sum + calculateDateTotal(db.generators), 0);
  };

  const getTotalGenerators = () => {
    return dateBookings.reduce((sum, db) => 
      sum + db.generators.reduce((gSum, g) => gSum + g.quantity, 0), 0
    );
  };

  const getTotalShifts = () => {
    return dateBookings.reduce((sum, db) => 
      sum + db.generators.reduce((gSum, g) => gSum + g.shifts, 0), 0
    );
  };

  const getTotalStandby = () => {
    return dateBookings.reduce((sum, db) => 
      sum + db.generators.filter(g => g.hasStandby).reduce((gSum, g) => gSum + g.quantity, 0), 0
    );
  };

  const handleDownloadInvoice = () => {
    // In a real app, this would generate and download a PDF
    alert('Invoice PDF download would start here');
  };

  const handleConfirmBooking = () => {
    if (selectedPayment) {
      onConfirm(selectedPayment);
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button
        variant="outline"
        onClick={onBack}
        className="gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Configuration
      </Button>

      {/* Summary Header */}
      <Card className="bg-gradient-to-br from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 text-white">
        <CardContent className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl mb-2">Booking Invoice</h2>
              <p className="text-emerald-100">Review your generator booking details</p>
            </div>
            <Button
              variant="outline"
              onClick={handleDownloadInvoice}
              className="gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-emerald-100 text-sm mb-1">Total Dates</div>
              <div className="text-3xl">{dateBookings.length}</div>
            </div>
            <div>
              <div className="text-emerald-100 text-sm mb-1">Total Generators</div>
              <div className="text-3xl">{getTotalGenerators()}</div>
            </div>
            <div>
              <div className="text-emerald-100 text-sm mb-1">Total Shifts</div>
              <div className="text-3xl">{getTotalShifts()}</div>
            </div>
            <div>
              <div className="text-emerald-100 text-sm mb-1">Standby Units</div>
              <div className="text-3xl">{getTotalStandby()}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Breakdown per Date */}
      <div className="space-y-4">
        <h3 className="text-lg text-gray-900 dark:text-white">Booking Breakdown</h3>
        
        {dateBookings.map((dateBooking, dateIndex) => (
          <Card key={dateIndex}>
            <CardHeader className="bg-gray-50 dark:bg-gray-800/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <CardTitle className="text-base">
                      {dateBooking.date.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {dateBooking.generators.length} generator configuration(s)
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 dark:text-gray-400">Date Total</div>
                  <div className="text-xl text-gray-900 dark:text-white">
                    ₹{calculateDateTotal(dateBooking.generators).toLocaleString()}
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              <div className="space-y-4">
                {dateBooking.generators.map((gen, genIndex) => {
                  const basePrice = GENERATOR_PRICES[gen.size as keyof typeof GENERATOR_PRICES] || 0;
                  const generatorCost = basePrice * gen.shifts * gen.quantity;
                  const transportCost = gen.includeTransport ? TRANSPORT_COST * gen.quantity : 0;
                  const fuelCost = gen.includeFuel ? FUEL_COST_PER_SHIFT * gen.shifts * gen.quantity : 0;
                  const standbyCost = gen.hasStandby ? STANDBY_COST * gen.quantity : 0;
                  const itemTotal = generatorCost + transportCost + fuelCost + standbyCost;

                  return (
                    <div 
                      key={gen.id}
                      className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                            <Zap className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div>
                            <div className="text-gray-900 dark:text-white">
                              {gen.size.toUpperCase()} Generator × {gen.quantity}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mt-1">
                              <MapPin className="w-3 h-3" />
                              {gen.location}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <Clock className="w-3 h-3" />
                              {gen.startTime} - {gen.endTime} ({gen.shifts} shift{gen.shifts > 1 ? 's' : ''})
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg text-gray-900 dark:text-white">
                            ₹{itemTotal.toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center justify-between text-gray-600 dark:text-gray-400">
                          <span>Generator Rental ({gen.shifts} × 6hr shifts)</span>
                          <span>₹{generatorCost.toLocaleString()}</span>
                        </div>
                        {gen.includeTransport && (
                          <div className="flex items-center justify-between text-gray-600 dark:text-gray-400">
                            <span>Transport</span>
                            <span>₹{transportCost.toLocaleString()}</span>
                          </div>
                        )}
                        {gen.includeFuel && (
                          <div className="flex items-center justify-between text-gray-600 dark:text-gray-400">
                            <span>Fuel Service</span>
                            <span>₹{fuelCost.toLocaleString()}</span>
                          </div>
                        )}
                        {gen.hasStandby && (
                          <div className="flex items-center justify-between text-yellow-600 dark:text-yellow-400">
                            <span>Standby Generator</span>
                            <span>₹{standbyCost.toLocaleString()}</span>
                          </div>
                        )}
                      </div>

                      {gen.notes && (
                        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div className="text-xs text-gray-600 dark:text-gray-400">Notes:</div>
                          <div className="text-sm text-gray-700 dark:text-gray-300 mt-1">{gen.notes}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payment Options */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Options</CardTitle>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Choose how you'd like to proceed with payment
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setSelectedPayment('now')}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                selectedPayment === 'now'
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  selectedPayment === 'now'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}>
                  <CreditCard className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 dark:text-white mb-1">Pay Now</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Complete payment immediately and confirm your booking
                  </p>
                  <Badge className="mt-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                    Instant Confirmation
                  </Badge>
                </div>
              </div>
            </button>

            <button
              onClick={() => setSelectedPayment('later')}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                selectedPayment === 'later'
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  selectedPayment === 'later'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}>
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-900 dark:text-white mb-1">Pay Later</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Submit booking request for admin approval before payment
                  </p>
                  <Badge className="mt-2 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400">
                    Requires Approval
                  </Badge>
                </div>
              </div>
            </button>
          </div>

          {selectedPayment === 'later' && (
            <div className="flex items-start gap-3 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5" />
              <div className="text-sm text-orange-700 dark:text-orange-300">
                <div className="font-medium mb-1">Payment on Approval</div>
                <div>Your booking will be pending until approved by admin. You'll receive a payment link once approved.</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Total and Confirm */}
      <Card className="border-2 border-emerald-200 dark:border-emerald-800">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-gray-600 dark:text-gray-400 mb-1">Grand Total</div>
              <div className="text-4xl text-emerald-600 dark:text-emerald-400">
                ₹{getGrandTotal().toLocaleString()}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                For {dateBookings.length} date(s), {getTotalGenerators()} generator(s), {getTotalShifts()} shift(s)
              </div>
            </div>
            <Button
              size="lg"
              onClick={handleConfirmBooking}
              disabled={!selectedPayment}
              className="gap-2 px-8"
            >
              <FileText className="w-5 h-5" />
              Confirm Booking
            </Button>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">
            <p>* Final invoice amount may vary based on actual fuel consumption and service hours</p>
            <p className="mt-1">* Standby generator charges will be refunded if unused</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}