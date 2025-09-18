import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { 
  Settings, 
  Save, 
  Upload, 
  Bell, 
  Mail, 
  Shield, 
  Database,
  Download,
  RefreshCw,
  Trash2,
  AlertTriangle
} from 'lucide-react';

export function AdminSettings() {
  const [settings, setSettings] = useState({
    instituteName: 'ABC Engineering College',
    instituteCode: 'AEC2024',
    tpoName: 'Dr. John Smith',
    tpoEmail: 'tpo@college.edu',
    tpoPhone: '+91 9876543210',
    address: 'Main Campus, University Road, City - 123456',
    
    // Notification settings
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    
    // System settings
    autoApproval: false,
    maxApplications: 5,
    applicationDeadline: 7,
    
    // Email templates
    welcomeEmail: 'Welcome to the TPO Portal! Your account has been created successfully.',
    approvalEmail: 'Congratulations! Your profile has been approved by the TPO.',
    rejectionEmail: 'We regret to inform you that your profile needs correction.',
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  const handleExportData = () => {
    alert('Exporting all data...');
  };

  const handleBackupData = () => {
    alert('Creating backup...');
  };

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      alert('Data cleared successfully!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl">Settings</h1>
        <p className="text-gray-600 mt-1">Configure system settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Institute Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Institute Information
              </CardTitle>
              <CardDescription>
                Basic information about your institution
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="instituteName">Institute Name</Label>
                  <Input
                    id="instituteName"
                    value={settings.instituteName}
                    onChange={(e) => setSettings(prev => ({ ...prev, instituteName: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="instituteCode">Institute Code</Label>
                  <Input
                    id="instituteCode"
                    value={settings.instituteCode}
                    onChange={(e) => setSettings(prev => ({ ...prev, instituteCode: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tpoName">TPO Name</Label>
                  <Input
                    id="tpoName"
                    value={settings.tpoName}
                    onChange={(e) => setSettings(prev => ({ ...prev, tpoName: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tpoEmail">TPO Email</Label>
                  <Input
                    id="tpoEmail"
                    type="email"
                    value={settings.tpoEmail}
                    onChange={(e) => setSettings(prev => ({ ...prev, tpoEmail: e.target.value }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tpoPhone">TPO Phone</Label>
                  <Input
                    id="tpoPhone"
                    value={settings.tpoPhone}
                    onChange={(e) => setSettings(prev => ({ ...prev, tpoPhone: e.target.value }))}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="address">Institute Address</Label>
                <Textarea
                  id="address"
                  value={settings.address}
                  onChange={(e) => setSettings(prev => ({ ...prev, address: e.target.value }))}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>
                Configure how notifications are sent to students
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-gray-600">Send notifications via email</p>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, emailNotifications: checked }))}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>SMS Notifications</Label>
                  <p className="text-sm text-gray-600">Send notifications via SMS</p>
                </div>
                <Switch
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, smsNotifications: checked }))}
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Push Notifications</Label>
                  <p className="text-sm text-gray-600">Send browser push notifications</p>
                </div>
                <Switch
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, pushNotifications: checked }))}
                />
              </div>
            </CardContent>
          </Card>

          {/* System Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                System Configuration
              </CardTitle>
              <CardDescription>
                Configure system behavior and limits
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label>Auto-approve Profiles</Label>
                  <p className="text-sm text-gray-600">Automatically approve student profiles</p>
                </div>
                <Switch
                  checked={settings.autoApproval}
                  onCheckedChange={(checked) => setSettings(prev => ({ ...prev, autoApproval: checked }))}
                />
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <Label htmlFor="maxApplications">Max Applications per Student</Label>
                <Select 
                  value={settings.maxApplications.toString()} 
                  onValueChange={(value) => setSettings(prev => ({ ...prev, maxApplications: parseInt(value) }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select limit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 Applications</SelectItem>
                    <SelectItem value="5">5 Applications</SelectItem>
                    <SelectItem value="10">10 Applications</SelectItem>
                    <SelectItem value="0">Unlimited</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="applicationDeadline">Application Deadline (days before drive)</Label>
                <Select 
                  value={settings.applicationDeadline.toString()} 
                  onValueChange={(value) => setSettings(prev => ({ ...prev, applicationDeadline: parseInt(value) }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select deadline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Day</SelectItem>
                    <SelectItem value="3">3 Days</SelectItem>
                    <SelectItem value="7">7 Days</SelectItem>
                    <SelectItem value="14">14 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Email Templates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Email Templates
              </CardTitle>
              <CardDescription>
                Customize email templates sent to students
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="welcomeEmail">Welcome Email</Label>
                <Textarea
                  id="welcomeEmail"
                  value={settings.welcomeEmail}
                  onChange={(e) => setSettings(prev => ({ ...prev, welcomeEmail: e.target.value }))}
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="approvalEmail">Profile Approval Email</Label>
                <Textarea
                  id="approvalEmail"
                  value={settings.approvalEmail}
                  onChange={(e) => setSettings(prev => ({ ...prev, approvalEmail: e.target.value }))}
                  rows={3}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="rejectionEmail">Profile Rejection Email</Label>
                <Textarea
                  id="rejectionEmail"
                  value={settings.rejectionEmail}
                  onChange={(e) => setSettings(prev => ({ ...prev, rejectionEmail: e.target.value }))}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleSave} className="w-full">
                <Save className="h-4 w-4 mr-2" />
                Save All Settings
              </Button>
              
              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Import Settings
              </Button>
              
              <Button variant="outline" className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Export Settings
              </Button>
            </CardContent>
          </Card>

          {/* Data Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Data Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleExportData} variant="outline" className="w-full">
                <Download className="h-4 w-4 mr-2" />
                Export All Data
              </Button>
              
              <Button onClick={handleBackupData} variant="outline" className="w-full">
                <RefreshCw className="h-4 w-4 mr-2" />
                Create Backup
              </Button>
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-orange-600">
                  <AlertTriangle className="h-4 w-4" />
                  <Label className="text-orange-600">Danger Zone</Label>
                </div>
                <Button 
                  onClick={handleClearData} 
                  variant="destructive" 
                  className="w-full"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear All Data
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* System Info */}
          <Card>
            <CardHeader>
              <CardTitle>System Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Version</span>
                  <span>v2.1.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Backup</span>
                  <span>2 days ago</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Storage Used</span>
                  <span>1.2 GB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Users</span>
                  <span>245</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Support */}
          <Card>
            <CardHeader>
              <CardTitle>Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full">
                Documentation
              </Button>
              <Button variant="outline" className="w-full">
                Contact Support
              </Button>
              <Button variant="outline" className="w-full">
                Report Issue
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}