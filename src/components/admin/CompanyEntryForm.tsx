import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Building2, Upload, Plus } from 'lucide-react';
import { Company } from '../../App';

interface CompanyEntryFormProps {
  onAddCompany: (company: Company) => void;
}

export function CompanyEntryForm({ onAddCompany }: CompanyEntryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    contactPerson: '',
    contactEmail: '',
    package: '',
    driveDate: '',
    driveTime: '',
    processDetails: '',
    minPercentage: '',
    selectedBranches: [] as string[]
  });

  const branches = [
    'Computer Science',
    'Information Technology',
    'Electronics',
    'Mechanical',
    'Civil',
    'Electrical'
  ];

  const industries = [
    'Software Development',
    'Data Science',
    'Consulting',
    'Finance',
    'Manufacturing',
    'Healthcare',
    'E-commerce',
    'Telecommunications'
  ];

  const handleBranchChange = (branch: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      selectedBranches: checked 
        ? [...prev.selectedBranches, branch]
        : prev.selectedBranches.filter(b => b !== branch)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const company: Company = {
      id: Date.now().toString(),
      name: formData.name,
      industry: formData.industry,
      contactPerson: formData.contactPerson,
      contactEmail: formData.contactEmail,
      eligibility: {
        branches: formData.selectedBranches,
        minPercentage: parseFloat(formData.minPercentage)
      },
      package: parseFloat(formData.package) * 100000, // Convert to rupees
      driveDate: new Date(formData.driveDate + 'T' + formData.driveTime).toISOString(),
      processDetails: formData.processDetails,
      status: 'upcoming'
    };

    onAddCompany(company);
    
    // Reset form
    setFormData({
      name: '',
      industry: '',
      contactPerson: '',
      contactEmail: '',
      package: '',
      driveDate: '',
      driveTime: '',
      processDetails: '',
      minPercentage: '',
      selectedBranches: []
    });

    alert('Company added successfully!');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="h-5 w-5" />
          Add New Company
        </CardTitle>
        <CardDescription>
          Enter company details and drive information
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Company Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Company Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Company Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="TechCorp Solutions"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="industry">Industry Type</Label>
                <Select onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {industries.map(industry => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contactPerson">Contact Person Name</Label>
                <Input
                  id="contactPerson"
                  value={formData.contactPerson}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactPerson: e.target.value }))}
                  placeholder="John Smith"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactEmail: e.target.value }))}
                  placeholder="john@company.com"
                  required
                />
              </div>
            </div>
          </div>

          {/* Eligibility Criteria */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Eligibility Criteria</h3>
            
            <div className="space-y-3">
              <Label>Eligible Branches</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {branches.map(branch => (
                  <div key={branch} className="flex items-center space-x-2">
                    <Checkbox
                      id={branch}
                      checked={formData.selectedBranches.includes(branch)}
                      onCheckedChange={(checked) => handleBranchChange(branch, checked as boolean)}
                    />
                    <Label htmlFor={branch} className="text-sm font-normal">
                      {branch}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="minPercentage">Minimum Percentage</Label>
                <Input
                  id="minPercentage"
                  type="number"
                  step="0.01"
                  value={formData.minPercentage}
                  onChange={(e) => setFormData(prev => ({ ...prev, minPercentage: e.target.value }))}
                  placeholder="75.0"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="package">Salary Package (in Lakhs)</Label>
                <Input
                  id="package"
                  type="number"
                  step="0.1"
                  value={formData.package}
                  onChange={(e) => setFormData(prev => ({ ...prev, package: e.target.value }))}
                  placeholder="8.5"
                  required
                />
              </div>
            </div>
          </div>

          {/* Drive Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Drive Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="driveDate">Drive Date</Label>
                <Input
                  id="driveDate"
                  type="date"
                  value={formData.driveDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, driveDate: e.target.value }))}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="driveTime">Drive Time</Label>
                <Input
                  id="driveTime"
                  type="time"
                  value={formData.driveTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, driveTime: e.target.value }))}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="processDetails">Process Details</Label>
              <Textarea
                id="processDetails"
                value={formData.processDetails}
                onChange={(e) => setFormData(prev => ({ ...prev, processDetails: e.target.value }))}
                placeholder="Online Test → Technical Interview → HR Round"
                rows={3}
                required
              />
            </div>
          </div>

          {/* File Upload */}
          <div className="space-y-4">
            <h3 className="font-medium text-lg">Documents</h3>
            
            <div className="space-y-2">
              <Label>Company Brochure (Optional)</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">Click to upload company brochure</p>
                <p className="text-xs text-gray-500">PDF format, max 10MB</p>
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1">
              <Plus className="h-4 w-4 mr-2" />
              Add Company
            </Button>
            <Button type="button" variant="outline" className="flex-1">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}