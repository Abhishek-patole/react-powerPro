import React, { useState } from 'react';
import { MapPin, Upload } from 'lucide-react';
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

interface AddSiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (siteData: SiteFormData) => void;
}

export interface SiteFormData {
  siteName: string;
  address: string;
  generatorKVA: string;
  usageNotes: string;
  contactName: string;
  contactPhone: string;
  contactRole: string;
}

export function AddSiteModal({ isOpen, onClose, onSave }: AddSiteModalProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<SiteFormData>({
    siteName: '',
    address: '',
    generatorKVA: '',
    usageNotes: '',
    contactName: '',
    contactPhone: '',
    contactRole: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({
      siteName: '',
      address: '',
      generatorKVA: '',
      usageNotes: '',
      contactName: '',
      contactPhone: '',
      contactRole: '',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t('dashboard.addSiteModal.title')}</DialogTitle>
          <DialogDescription>
            Add a new site location to quickly book generators in the future.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Site Details */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="siteName">{t('dashboard.addSiteModal.siteName')}</Label>
              <Input
                id="siteName"
                placeholder={t('dashboard.addSiteModal.siteNamePlaceholder')}
                value={formData.siteName}
                onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="address">{t('dashboard.addSiteModal.address')}</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  id="address"
                  className="pl-10"
                  placeholder={t('dashboard.addSiteModal.addressPlaceholder')}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="generatorKVA">{t('dashboard.addSiteModal.generatorNeeded')}</Label>
              <Input
                id="generatorKVA"
                placeholder="e.g., 125 kVA, Diesel"
                value={formData.generatorKVA}
                onChange={(e) => setFormData({ ...formData, generatorKVA: e.target.value })}
                required
              />
            </div>

            <div>
              <Label htmlFor="usageNotes">{t('dashboard.addSiteModal.usageNotes')}</Label>
              <Textarea
                id="usageNotes"
                placeholder={t('dashboard.addSiteModal.usageNotesPlaceholder')}
                value={formData.usageNotes}
                onChange={(e) => setFormData({ ...formData, usageNotes: e.target.value })}
                rows={3}
              />
            </div>

            <div>
              <Label className="mb-2 block">{t('dashboard.addSiteModal.uploadPhotos')}</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-emerald-500 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
              </div>
            </div>
          </div>

          {/* Primary Contact */}
          <div className="space-y-4 pt-4 border-t">
            <h4>{t('dashboard.addSiteModal.primaryContact')}</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactName">{t('dashboard.addSiteModal.contactName')}</Label>
                <Input
                  id="contactName"
                  placeholder="John Doe"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="contactPhone">{t('dashboard.addSiteModal.contactPhone')}</Label>
                <Input
                  id="contactPhone"
                  placeholder="+1 234 567 8900"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contactRole">{t('dashboard.addSiteModal.contactRole')}</Label>
              <Input
                id="contactRole"
                placeholder="Facility Manager"
                value={formData.contactRole}
                onChange={(e) => setFormData({ ...formData, contactRole: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
              {t('dashboard.addSiteModal.saveSite')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
