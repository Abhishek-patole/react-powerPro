import React, { useState } from 'react';
import { FileText } from 'lucide-react';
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

interface SiteInstructionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SiteInstructionsData) => void;
  initialData?: SiteInstructionsData;
  siteName?: string;
}

export interface SiteInstructionsData {
  entryInstructions: string;
  securityPhone: string;
  gateTimingFrom: string;
  gateTimingTo: string;
}

export function SiteInstructionsModal({ isOpen, onClose, onSave, initialData, siteName }: SiteInstructionsModalProps) {
  const [formData, setFormData] = useState<SiteInstructionsData>(
    initialData || {
      entryInstructions: '',
      securityPhone: '',
      gateTimingFrom: '',
      gateTimingTo: '',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-600" />
            Site Entry Instructions
          </DialogTitle>
          <DialogDescription>
            {siteName ? `Add entry instructions for ${siteName}` : 'Add site entry instructions for delivery team'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="entryInstructions">Entry Instructions</Label>
            <Textarea
              id="entryInstructions"
              placeholder="e.g., Enter through main gate, ask for facility manager, parking on left side..."
              value={formData.entryInstructions}
              onChange={(e) => setFormData({ ...formData, entryInstructions: e.target.value })}
              rows={4}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Provide clear directions for our delivery team
            </p>
          </div>

          <div>
            <Label htmlFor="securityPhone">Security / Watchman Phone Number</Label>
            <Input
              id="securityPhone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.securityPhone}
              onChange={(e) => setFormData({ ...formData, securityPhone: e.target.value })}
            />
          </div>

          <div>
            <Label>Gate Timing</Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="gateTimingFrom" className="text-xs text-muted-foreground">From</Label>
                <Input
                  id="gateTimingFrom"
                  type="time"
                  value={formData.gateTimingFrom}
                  onChange={(e) => setFormData({ ...formData, gateTimingFrom: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="gateTimingTo" className="text-xs text-muted-foreground">To</Label>
                <Input
                  id="gateTimingTo"
                  type="time"
                  value={formData.gateTimingTo}
                  onChange={(e) => setFormData({ ...formData, gateTimingTo: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-900 dark:text-blue-200">
              These instructions will be shared with our delivery and service teams to ensure smooth operations at your site.
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
              Save Instructions
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
