import React from 'react';
import { MapPin, Zap, User, FileText } from 'lucide-react';
import { Card, CardContent, CardFooter } from '../ui/card';
import { Button } from '../ui/button';
import { MapPreview } from './MapPreview';
import { Tag } from './Tag';
import { useLanguage } from '../LanguageProvider';

export interface Site {
  id: string;
  name: string;
  location: string;
  tags: string[];
  generatorPreference: string;
  primaryContact?: {
    name: string;
    phone: string;
    role: string;
  };
}

interface SiteCardProps {
  site: Site;
  onBookAgain?: (siteId: string) => void;
  onEdit?: (siteId: string) => void;
  onAddContact?: (siteId: string) => void;
  onAddInstructions?: (siteId: string) => void;
}

export function SiteCard({ site, onBookAgain, onEdit, onAddContact, onAddInstructions }: SiteCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <MapPreview location={site.location} className="h-32" />
      
      <CardContent className="p-4">
        <div className="mb-3">
          <h3 className="mb-1">{site.name}</h3>
          <div className="flex items-center text-sm text-muted-foreground gap-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{site.location}</span>
          </div>
        </div>

        {/* Tags */}
        {site.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {site.tags.map((tag, index) => {
              const variant = tag.toLowerCase().includes('silent') ? 'silent' 
                : tag.toLowerCase().includes('cable') ? 'default'
                : 'default';
              return <Tag key={index} variant={variant}>{tag}</Tag>;
            })}
          </div>
        )}

        {/* Generator Preference */}
        <div className="flex items-center gap-2 p-2.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg mb-3">
          <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">{t('dashboard.siteCard.generatorPreference')}</p>
            <p className="text-sm">{site.generatorPreference}</p>
          </div>
        </div>

        {/* Primary Contact */}
        {site.primaryContact && (
          <div className="flex items-center gap-2 p-2.5 bg-gray-50 dark:bg-gray-800/50 rounded-lg mb-3">
            <User className="w-4 h-4 text-gray-500" />
            <div className="flex-1">
              <p className="text-sm">{site.primaryContact.name}</p>
              <p className="text-xs text-muted-foreground">{site.primaryContact.role}</p>
            </div>
          </div>
        )}

        {/* Site Instructions Button */}
        <Button
          onClick={() => onAddInstructions?.(site.id)}
          variant="ghost"
          size="sm"
          className="w-full mb-3 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
        >
          <FileText className="w-4 h-4 mr-2" />
          Add Site Instructions
        </Button>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          onClick={() => onBookAgain?.(site.id)}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          {t('dashboard.siteCard.bookAgain')}
        </Button>
        <Button
          onClick={() => onEdit?.(site.id)}
          variant="outline"
          className="flex-1"
        >
          {t('dashboard.siteCard.editSite')}
        </Button>
      </CardFooter>
    </Card>
  );
}