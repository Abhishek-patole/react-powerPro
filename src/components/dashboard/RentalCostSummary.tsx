import React from 'react';
import { IndianRupee, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';

interface RentalCostSummaryProps {
  generatorRentPerDay: number;
  numberOfDays: number;
  transportCost: number;
  fuelChargeApprox: number;
  showDisclaimer?: boolean;
}

export function RentalCostSummary({
  generatorRentPerDay,
  numberOfDays,
  transportCost,
  fuelChargeApprox,
  showDisclaimer = true,
}: RentalCostSummaryProps) {
  const subtotal = generatorRentPerDay * numberOfDays;
  const total = subtotal + transportCost + fuelChargeApprox;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IndianRupee className="w-5 h-5 text-emerald-600" />
          Estimated Rental Cost
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Generator Rent ({formatCurrency(generatorRentPerDay)} × {numberOfDays} days)
            </span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Transport Cost</span>
            <span className="font-medium">{formatCurrency(transportCost)}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Fuel Charge (Approx.)</span>
            <span className="font-medium">{formatCurrency(fuelChargeApprox)}</span>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between pt-2">
          <span className="font-semibold">Total Estimate</span>
          <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(total)}
          </span>
        </div>

        {showDisclaimer && (
          <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <div className="flex gap-2">
              <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-900 dark:text-amber-200">
                <strong>Note:</strong> This is an estimated cost. Final invoice may vary depending on actual fuel consumption, rental duration adjustments, and any additional services requested.
              </p>
            </div>
          </div>
        )}

        <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
          <h5 className="text-xs font-semibold mb-2">What's Included:</h5>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Generator installation and setup</li>
            <li>• Regular maintenance visits</li>
            <li>• 24/7 technical support</li>
            <li>• Emergency replacement if needed</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
