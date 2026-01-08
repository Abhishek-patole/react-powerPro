import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { Button } from './components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { ReminderCard, Reminder } from './components/dashboard/ReminderCard';
import { useLanguage } from './components/LanguageProvider';
import { toast } from 'sonner@2.0.3';

export default function SmartRemindersPage() {
  const { t } = useLanguage();
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [siteFilter, setSiteFilter] = useState<string>('all');
  const [generatorFilter, setGeneratorFilter] = useState<string>('all');

  // Mock reminders data
  const reminders: Reminder[] = [
    {
      id: '1',
      message: 'Last year, same date, you booked a 125kVA at Hotel Blueberry',
      generator: '125 kVA Diesel',
      site: 'Hotel Blueberry',
      date: 'December 20',
      year: '2023',
    },
    {
      id: '2',
      message: 'Last year, same date, you booked a 65kVA at Grand Banquet Hall',
      generator: '65 kVA Diesel',
      site: 'Grand Banquet Hall',
      date: 'October 15',
      year: '2023',
    },
    {
      id: '3',
      message: 'Last year, same date, you booked a 250kVA at Construction Site Alpha',
      generator: '250 kVA Diesel',
      site: 'Construction Site Alpha',
      date: 'September 5',
      year: '2023',
    },
    {
      id: '4',
      message: 'Last year, same date, you booked a 180kVA at City Hospital',
      generator: '180 kVA Diesel (Silent)',
      site: 'City Hospital',
      date: 'August 12',
      year: '2023',
    },
  ];

  const handleBookAgain = (reminderId: string) => {
    toast.success('Redirecting to booking page...');
  };

  const handleResetFilters = () => {
    setMonthFilter('all');
    setSiteFilter('all');
    setGeneratorFilter('all');
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2">{t('dashboard.remindersTitle')}</h1>
        <p className="text-muted-foreground">{t('dashboard.remindersSubtitle')}</p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-border p-4 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm">{t('dashboard.filters')}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">
              {t('dashboard.filterByMonth')}
            </label>
            <Select value={monthFilter} onValueChange={setMonthFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Months</SelectItem>
                <SelectItem value="january">January</SelectItem>
                <SelectItem value="february">February</SelectItem>
                <SelectItem value="march">March</SelectItem>
                <SelectItem value="april">April</SelectItem>
                <SelectItem value="may">May</SelectItem>
                <SelectItem value="june">June</SelectItem>
                <SelectItem value="july">July</SelectItem>
                <SelectItem value="august">August</SelectItem>
                <SelectItem value="september">September</SelectItem>
                <SelectItem value="october">October</SelectItem>
                <SelectItem value="november">November</SelectItem>
                <SelectItem value="december">December</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-muted-foreground mb-2 block">
              {t('dashboard.filterBySite')}
            </label>
            <Select value={siteFilter} onValueChange={setSiteFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sites</SelectItem>
                <SelectItem value="hotel">Hotel Blueberry</SelectItem>
                <SelectItem value="banquet">Grand Banquet Hall</SelectItem>
                <SelectItem value="construction">Construction Site Alpha</SelectItem>
                <SelectItem value="hospital">City Hospital</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm text-muted-foreground mb-2 block">
              {t('dashboard.filterByGenerator')}
            </label>
            <Select value={generatorFilter} onValueChange={setGeneratorFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Generators</SelectItem>
                <SelectItem value="65">65 kVA</SelectItem>
                <SelectItem value="125">125 kVA</SelectItem>
                <SelectItem value="180">180 kVA</SelectItem>
                <SelectItem value="250">250 kVA</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={handleResetFilters}
              className="w-full"
            >
              {t('dashboard.reset')}
            </Button>
          </div>
        </div>
      </div>

      {/* Reminders List */}
      {reminders.length > 0 ? (
        <div className="space-y-4">
          {reminders.map((reminder) => (
            <ReminderCard
              key={reminder.id}
              reminder={reminder}
              onBookAgain={handleBookAgain}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">{t('dashboard.noReminders')}</p>
        </div>
      )}
    </div>
  );
}
