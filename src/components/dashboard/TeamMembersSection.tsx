import React, { useState } from 'react';
import { Users, UserPlus, Mail, Shield, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { toast } from 'sonner@2.0.3';

interface TeamMember {
  id: string;
  email: string;
  role: 'admin' | 'operator' | 'viewer';
  permissions: {
    canBook: boolean;
    canRaiseService: boolean;
    canViewOnly: boolean;
  };
  status: 'active' | 'pending';
}

interface TeamMembersSectionProps {
  clientId: string;
}

export function TeamMembersSection({ clientId }: TeamMembersSectionProps) {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'admin' | 'operator' | 'viewer'>('viewer');
  const [permissions, setPermissions] = useState({
    canBook: false,
    canRaiseService: false,
    canViewOnly: true,
  });

  // Mock team members data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      email: 'john.smith@example.com',
      role: 'admin',
      permissions: {
        canBook: true,
        canRaiseService: true,
        canViewOnly: true,
      },
      status: 'active',
    },
    {
      id: '2',
      email: 'sarah.manager@example.com',
      role: 'operator',
      permissions: {
        canBook: true,
        canRaiseService: true,
        canViewOnly: true,
      },
      status: 'active',
    },
    {
      id: '3',
      email: 'viewer@example.com',
      role: 'viewer',
      permissions: {
        canBook: false,
        canRaiseService: false,
        canViewOnly: true,
      },
      status: 'pending',
    },
  ]);

  const handleInvite = () => {
    if (!inviteEmail) {
      toast.error('Please enter an email address');
      return;
    }

    const newMember: TeamMember = {
      id: Date.now().toString(),
      email: inviteEmail,
      role: inviteRole,
      permissions,
      status: 'pending',
    };

    setTeamMembers([...teamMembers, newMember]);
    setIsInviteModalOpen(false);
    setInviteEmail('');
    setInviteRole('viewer');
    setPermissions({
      canBook: false,
      canRaiseService: false,
      canViewOnly: true,
    });
    toast.success(`Invitation sent to ${inviteEmail}`);
  };

  const handleRemoveMember = (memberId: string) => {
    setTeamMembers(teamMembers.filter(m => m.id !== memberId));
    toast.success('Team member removed');
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'operator':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'viewer':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
      default:
        return '';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    return status === 'active'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
      : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            Team Members
          </CardTitle>
          <Button
            onClick={() => setIsInviteModalOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            size="sm"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Invite User
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">{member.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getRoleBadgeColor(member.role)}>
                    <Shield className="w-3 h-3 mr-1" />
                    {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                  </Badge>
                  <Badge className={getStatusBadgeColor(member.status)}>
                    {member.status === 'active' ? 'Active' : 'Invitation Pending'}
                  </Badge>
                </div>
                <div className="flex gap-4 mt-2 text-xs text-muted-foreground">
                  {member.permissions.canBook && <span>✓ Can Book</span>}
                  {member.permissions.canRaiseService && <span>✓ Can Raise Service Requests</span>}
                  {member.permissions.canViewOnly && !member.permissions.canBook && <span>○ View Only</span>}
                </div>
              </div>
              {member.role !== 'admin' && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveMember(member.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Invite Modal */}
        <Dialog open={isInviteModalOpen} onOpenChange={setIsInviteModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Invite New Team Member</DialogTitle>
              <DialogDescription>
                Send an invitation to add a new user to your organization
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="colleague@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="role">Role *</Label>
                <Select value={inviteRole} onValueChange={(value: any) => setInviteRole(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin - Full access</SelectItem>
                    <SelectItem value="operator">Operator - Can book & manage</SelectItem>
                    <SelectItem value="viewer">Viewer - Read-only access</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3 pt-4 border-t">
                <Label>Permissions</Label>
                <div className="flex items-center justify-between">
                  <Label htmlFor="canBook" className="cursor-pointer">
                    Can create bookings
                  </Label>
                  <Switch
                    id="canBook"
                    checked={permissions.canBook}
                    onCheckedChange={(checked) => setPermissions({ ...permissions, canBook: checked })}
                    disabled={inviteRole === 'admin'}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="canRaiseService" className="cursor-pointer">
                    Can raise service requests
                  </Label>
                  <Switch
                    id="canRaiseService"
                    checked={permissions.canRaiseService}
                    onCheckedChange={(checked) => setPermissions({ ...permissions, canRaiseService: checked })}
                    disabled={inviteRole === 'admin'}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="canViewOnly" className="cursor-pointer">
                    View-only access
                  </Label>
                  <Switch
                    id="canViewOnly"
                    checked={permissions.canViewOnly}
                    onCheckedChange={(checked) => setPermissions({ ...permissions, canViewOnly: checked })}
                    disabled={inviteRole === 'admin'}
                  />
                </div>
              </div>

              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-xs text-blue-900 dark:text-blue-200">
                  The invited user will receive an email with instructions to access the dashboard.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsInviteModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleInvite} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
