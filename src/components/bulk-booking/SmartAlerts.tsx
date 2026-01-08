import React from 'react';
import { AlertCircle, Lightbulb, MapPin, Truck } from 'lucide-react';
import { Badge } from '../ui/badge';
import { GeneratorConfig } from './GeneratorConfigCard';

interface SmartAlertsProps {
  dateBookings: Array<{
    date: Date;
    generators: GeneratorConfig[];
  }>;
}

export function SmartAlerts({ dateBookings }: SmartAlertsProps) {
  const alerts: Array<{ type: 'warning' | 'suggestion'; message: string; icon: React.ReactNode }> = [];

  // Check for missing locations
  const generatorsWithoutLocation = dateBookings.flatMap(db => 
    db.generators.filter(g => !g.location)
  );
  if (generatorsWithoutLocation.length > 0) {
    alerts.push({
      type: 'warning',
      message: `${generatorsWithoutLocation.length} generator(s) missing location information`,
      icon: <MapPin className="w-4 h-4" />
    });
  }

  // Check for time overlaps on the same date
  dateBookings.forEach(db => {
    const times = db.generators.map(g => ({
      start: g.startTime,
      location: g.location
    }));
    
    const sameSiteGenerators = new Map<string, number>();
    times.forEach(t => {
      if (t.location) {
        sameSiteGenerators.set(t.location, (sameSiteGenerators.get(t.location) || 0) + 1);
      }
    });

    sameSiteGenerators.forEach((count, location) => {
      if (count > 1) {
        alerts.push({
          type: 'suggestion',
          message: `${count} generators at "${location}" - consider bundling transport`,
          icon: <Truck className="w-4 h-4" />
        });
      }
    });
  });

  // Check for generators without start time
  const generatorsWithoutTime = dateBookings.flatMap(db => 
    db.generators.filter(g => !g.startTime)
  );
  if (generatorsWithoutTime.length > 0) {
    alerts.push({
      type: 'warning',
      message: `${generatorsWithoutTime.length} generator(s) missing start time`,
      icon: <AlertCircle className="w-4 h-4" />
    });
  }

  // Suggest standby for high-capacity generators
  const highCapacityWithoutStandby = dateBookings.flatMap(db => 
    db.generators.filter(g => 
      (g.size === '180kva' || g.size === '250kva') && !g.hasStandby
    )
  );
  if (highCapacityWithoutStandby.length > 0) {
    alerts.push({
      type: 'suggestion',
      message: `Consider adding standby generators for ${highCapacityWithoutStandby.length} high-capacity unit(s)`,
      icon: <Lightbulb className="w-4 h-4" />
    });
  }

  if (alerts.length === 0) return null;

  return (
    <div className="space-y-3">
      {alerts.map((alert, index) => (
        <div
          key={index}
          className={`flex items-start gap-3 p-4 rounded-lg border ${
            alert.type === 'warning'
              ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
              : 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
          }`}
        >
          <div className={`mt-0.5 ${
            alert.type === 'warning'
              ? 'text-red-600 dark:text-red-400'
              : 'text-blue-600 dark:text-blue-400'
          }`}>
            {alert.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge 
                variant="outline" 
                className={`text-xs ${
                  alert.type === 'warning'
                    ? 'border-red-300 dark:border-red-700 text-red-700 dark:text-red-400'
                    : 'border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-400'
                }`}
              >
                {alert.type === 'warning' ? 'Warning' : 'Suggestion'}
              </Badge>
            </div>
            <p className={`text-sm ${
              alert.type === 'warning'
                ? 'text-red-700 dark:text-red-300'
                : 'text-blue-700 dark:text-blue-300'
            }`}>
              {alert.message}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
