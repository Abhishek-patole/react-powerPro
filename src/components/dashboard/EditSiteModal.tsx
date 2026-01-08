import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { useLanguage } from '../LanguageProvider';
import { Site } from './SiteCard';

interface EditSiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (siteData: Partial<Site>) => void;
  site: Site;
}

export function EditSiteModal({ isOpen, onClose, onSave, site }: EditSiteModalProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: site.name,
    location: site.location,
    generatorPreference: site.generatorPreference,
    tags: site.tags.join(', '),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...site,
      name: formData.name,
      location: formData.location,
      generatorPreference: formData.generatorPreference,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Site Details</DialogTitle>
          <DialogDescription>
            Update the information for {site.name}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Site Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="location">Location</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                id="location"
                className="pl-10"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="generatorPreference">Generator Preference</Label>
            <Input
              id="generatorPreference"
              placeholder="e.g., 125 kVA, Diesel"
              value={formData.generatorPreference}
              onChange={(e) => setFormData({ ...formData, generatorPreference: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="tags">Tags (comma-separated)</Label>
            <Input
              id="tags"
              placeholder="e.g., Silent, Long cable run"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Separate multiple tags with commas
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
