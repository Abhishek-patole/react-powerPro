import React from 'react';
import { Calendar, MapPin, Zap } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { useLanguage } from '../LanguageProvider';

export interface Reminder {
  id: string;
  message: string;
  generator: string;
  site: string;
  date: string;
  year: string;
}

interface ReminderCardProps {
  reminder: Reminder;
  onBookAgain?: (reminderId: string) => void;
}

export function ReminderCard({ reminder, onBookAgain }: ReminderCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{reminder.date}, {reminder.year}</span>
            </div>
            
            <p className="mb-3 text-sm">
              {t('dashboard.reminderCard.lastYear')}{' '}
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                {reminder.generator}
              </span>{' '}
              {t('dashboard.reminderCard.at')}{' '}
              <span className="font-medium">{reminder.site}</span>
            </p>

            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{reminder.generator}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{reminder.site}</span>
              </div>
            </div>
          </div>

          <Button
            onClick={() => onBookAgain?.(reminder.id)}
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap"
          >
            {t('dashboard.reminderCard.bookAgain')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
