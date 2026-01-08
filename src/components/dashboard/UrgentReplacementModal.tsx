import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';

interface UrgentReplacementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UrgentReplacementFormData) => void;
  site?: string;
  generator?: string;
}

export interface UrgentReplacementFormData {
  issueType: string;
  additionalNotes: string;
}

export function UrgentReplacementModal({ isOpen, onClose, onSubmit, site, generator }: UrgentReplacementModalProps) {
  const [formData, setFormData] = useState<UrgentReplacementFormData>({
    issueType: '',
    additionalNotes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({
      issueType: '',
      additionalNotes: '',
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Request Urgent Replacement
          </DialogTitle>
          <DialogDescription>
            Request an immediate replacement generator. Our team will be notified instantly.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Auto-filled fields */}
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg space-y-3">
            <div>
              <Label className="text-xs text-muted-foreground">Site</Label>
              <p className="font-medium">{site || 'Not specified'}</p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Current Generator</Label>
              <p className="font-medium">{generator || 'Not specified'}</p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Priority</Label>
              <Badge variant="destructive" className="mt-1">URGENT</Badge>
            </div>
          </div>

          <div>
            <Label htmlFor="issueType">Issue Type *</Label>
            <Select value={formData.issueType} onValueChange={(value) => setFormData({ ...formData, issueType: value })} required>
              <SelectTrigger>
                <SelectValue placeholder="Select the primary issue" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="breakdown">Complete Breakdown</SelectItem>
                <SelectItem value="fuel-leak">Fuel Leak</SelectItem>
                <SelectItem value="sound-issue">Excessive Noise / Sound Issue</SelectItem>
                <SelectItem value="power-failure">Power Failure / Low Output</SelectItem>
                <SelectItem value="safety-concern">Safety Concern</SelectItem>
                <SelectItem value="other">Other Critical Issue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="additionalNotes">Additional Notes *</Label>
            <Textarea
              id="additionalNotes"
              placeholder="Please describe the issue and any immediate actions you've taken..."
              value={formData.additionalNotes}
              onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
              rows={5}
              required
            />
          </div>

          <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <p className="text-sm text-amber-900 dark:text-amber-200">
              <strong>Response Time:</strong> Our emergency team will contact you within 30 minutes and dispatch a replacement unit immediately.
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white">
              Submit Urgent Request
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
