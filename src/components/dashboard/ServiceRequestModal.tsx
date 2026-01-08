import React, { useState } from 'react';
import { Wrench } from 'lucide-react';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useLanguage } from '../LanguageProvider';

interface ServiceRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ServiceRequestFormData) => void;
}

export interface ServiceRequestFormData {
  generator: string;
  site: string;
  issueType: string;
  description: string;
  urgency: string;
}

export function ServiceRequestModal({ isOpen, onClose, onSubmit }: ServiceRequestModalProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<ServiceRequestFormData>({
    generator: '',
    site: '',
    issueType: '',
    description: '',
    urgency: 'normal',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      generator: '',
      site: '',
      issueType: '',
      description: '',
      urgency: 'normal',
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-emerald-600" />
            Raise New Service Request
          </DialogTitle>
          <DialogDescription>
            Submit a service request and our team will respond within 2 hours.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="generator">Generator Model</Label>
            <Input
              id="generator"
              placeholder="e.g., 125 kVA Diesel"
              value={formData.generator}
              onChange={(e) => setFormData({ ...formData, generator: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="site">Site Location</Label>
            <Input
              id="site"
              placeholder="e.g., Hotel Blueberry, Mumbai"
              value={formData.site}
              onChange={(e) => setFormData({ ...formData, site: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="issueType">Issue Type</Label>
            <Select value={formData.issueType} onValueChange={(value) => setFormData({ ...formData, issueType: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select issue type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fuel-issue">Fuel Issue</SelectItem>
                <SelectItem value="noise">Unusual Noise</SelectItem>
                <SelectItem value="power-output">Power Output Problem</SelectItem>
                <SelectItem value="oil-leak">Oil Leak</SelectItem>
                <SelectItem value="electrical">Electrical Issue</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="urgency">Urgency Level</Label>
            <Select value={formData.urgency} onValueChange={(value) => setFormData({ ...formData, urgency: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low - Can wait 24-48 hours</SelectItem>
                <SelectItem value="normal">Normal - Within 12 hours</SelectItem>
                <SelectItem value="high">High - Within 4 hours</SelectItem>
                <SelectItem value="critical">Critical - Immediate attention needed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe the issue in detail..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">
              Submit Request
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
