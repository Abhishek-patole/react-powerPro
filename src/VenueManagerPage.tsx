import React, { useState } from 'react';
import { Search, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Badge } from './components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { ExportButton } from './components/dashboard/ExportButton';
import { useLanguage } from './components/LanguageProvider';
import { toast } from 'sonner@2.0.3';

interface Venue {
  id: string;
  name: string;
  lastBooking: string;
  generatorUsed: string;
  status: 'active' | 'completed';
  location: string;
}

export default function VenueManagerPage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [sizeFilter, setSizeFilter] = useState<string>('all');
  const [areaFilter, setAreaFilter] = useState<string>('all');

  // Mock venues data
  const venues: Venue[] = [
    {
      id: '1',
      name: 'Hotel Blueberry',
      lastBooking: 'Nov 25, 2024',
      generatorUsed: '125 kVA Diesel',
      status: 'active',
      location: 'Mumbai',
    },
    {
      id: '2',
      name: 'Grand Banquet Hall',
      lastBooking: 'Oct 15, 2024',
      generatorUsed: '65 kVA Diesel',
      status: 'completed',
      location: 'Pune',
    },
    {
      id: '3',
      name: 'Construction Site Alpha',
      lastBooking: 'Sep 5, 2024',
      generatorUsed: '250 kVA Diesel',
      status: 'completed',
      location: 'Nashik',
    },
    {
      id: '4',
      name: 'City Hospital',
      lastBooking: 'Aug 12, 2024',
      generatorUsed: '180 kVA Diesel (Silent)',
      status: 'completed',
      location: 'Pune',
    },
    {
      id: '5',
      name: 'Tech Park Building B',
      lastBooking: 'Dec 1, 2024',
      generatorUsed: '90 kVA Diesel',
      status: 'active',
      location: 'Mumbai',
    },
  ];

  const handleRebook = (venueId: string) => {
    toast.success('Redirecting to booking page with pre-filled site information...');
  };

  const filteredVenues = venues.filter((venue) =>
    venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    venue.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    return status === 'active'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
      : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="mb-2">{t('dashboard.venueManagerTitle')}</h1>
        <p className="text-muted-foreground">{t('dashboard.venueManagerSubtitle')}</p>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t('dashboard.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Select value={sizeFilter} onValueChange={setSizeFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder={t('dashboard.filterBySize')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sizes</SelectItem>
              <SelectItem value="small">Small (5-50 kVA)</SelectItem>
              <SelectItem value="medium">Medium (51-150 kVA)</SelectItem>
              <SelectItem value="large">Large (151-300 kVA)</SelectItem>
            </SelectContent>
          </Select>

          <Select value={areaFilter} onValueChange={setAreaFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder={t('dashboard.filterByArea')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Cities</SelectItem>
              <SelectItem value="mumbai">Mumbai</SelectItem>
              <SelectItem value="pune">Pune</SelectItem>
              <SelectItem value="nashik">Nashik</SelectItem>
            </SelectContent>
          </Select>

          <ExportButton label={t('dashboard.exportReport')} />
        </div>
      </div>

      {/* Table */}
      {filteredVenues.length > 0 ? (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t('dashboard.venueName')}</TableHead>
                <TableHead>{t('dashboard.lastBooking')}</TableHead>
                <TableHead>{t('dashboard.generatorUsed')}</TableHead>
                <TableHead>{t('dashboard.status')}</TableHead>
                <TableHead className="text-right">{t('dashboard.actions')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredVenues.map((venue) => (
                <TableRow key={venue.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{venue.name}</p>
                      <p className="text-sm text-muted-foreground">{venue.location}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                      <span>{venue.lastBooking}</span>
                    </div>
                  </TableCell>
                  <TableCell>{venue.generatorUsed}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(venue.status)}>
                      {venue.status === 'active' ? t('dashboard.active') : t('dashboard.completed')}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      onClick={() => handleRebook(venue.id)}
                      size="sm"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                      {t('dashboard.rebook')}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">{t('dashboard.noVenues')}</p>
        </div>
      )}
    </div>
  );
}