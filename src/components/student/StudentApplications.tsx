import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { 
  FileText, 
  Building2, 
  Calendar, 
  DollarSign, 
  Eye, 
  Search, 
  Filter,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { Company, Application } from '../../App';

interface StudentApplicationsProps {
  companies: Company[];
  applications: Application[];
  onApply: (application: Application) => void;
}

export function StudentApplications({ companies, applications, onApply }: StudentApplicationsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const getCompanyById = (companyId: string) => {
    return companies.find(c => c.id === companyId);
  };

  const getApplicationStatus = (companyId: string) => {
    return applications.find(app => app.companyId === companyId);
  };

  const handleApply = (companyId: string) => {
    const application: Application = {
      id: Date.now().toString(),
      studentId: 'current-student-id', // This would be the actual student ID
      companyId: companyId,
      status: 'applied',
      appliedAt: new Date().toISOString()
    };
    
    onApply(application);
  };

  const filteredApplications = applications.filter(app => {
    const company = getCompanyById(app.companyId);
    const matchesSearch = company?.name.toLowerCase().includes(searchTerm.toLowerCase()) || false;
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const availableCompanies = companies.filter(company => 
    company.status === 'upcoming' && !getApplicationStatus(company.id)
  );

  const getStatusIcon = (status: Application['status']) => {
    switch (status) {
      case 'applied':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'shortlisted':
        return <AlertCircle className="h-4 w-4 text-orange-500" />;
      case 'selected':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'applied':
        return 'secondary';
      case 'shortlisted':
        return 'default';
      case 'selected':
        return 'default';
      case 'rejected':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl">My Applications</h1>
        <p className="text-gray-600 mt-1">Track your job applications and apply to new opportunities</p>
      </div>

      {/* Available Opportunities */}
      {availableCompanies.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Available Opportunities
            </CardTitle>
            <CardDescription>
              New job drives you can apply for
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableCompanies.slice(0, 6).map(company => (
                <Card key={company.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium">{company.name}</h4>
                        <p className="text-sm text-gray-600">{company.industry}</p>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span>₹{(company.package / 100000).toFixed(1)}L</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          <span>{new Date(company.driveDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 pt-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => setSelectedCompany(company)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              Details
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                        
                        <Button 
                          size="sm" 
                          onClick={() => handleApply(company.id)}
                        >
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Applied Applications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            My Applications ({applications.length})
          </CardTitle>
          <CardDescription>
            Track the status of your job applications
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search companies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Applications</SelectItem>
                <SelectItem value="applied">Applied</SelectItem>
                <SelectItem value="shortlisted">Shortlisted</SelectItem>
                <SelectItem value="selected">Selected</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Applications Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map(application => {
                  const company = getCompanyById(application.companyId);
                  if (!company) return null;
                  
                  return (
                    <TableRow key={application.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{company.name}</p>
                          <p className="text-sm text-gray-600">{company.industry}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span>₹{(company.package / 100000).toFixed(1)}L</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {new Date(application.appliedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(application.status)}
                          <Badge variant={getStatusColor(application.status)}>
                            {application.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => setSelectedCompany(company)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredApplications.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                      {applications.length === 0 
                        ? "You haven't applied to any companies yet"
                        : "No applications match your filters"
                      }
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Company Details Dialog */}
      {selectedCompany && (
        <Dialog>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedCompany.name}</DialogTitle>
              <DialogDescription>
                {selectedCompany.industry} • ₹{(selectedCompany.package / 100000).toFixed(1)} Lakhs
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-600">Contact Person</p>
                  <p>{selectedCompany.contactPerson}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Email</p>
                  <p>{selectedCompany.contactEmail}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Drive Date</p>
                  <p>{new Date(selectedCompany.driveDate).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Min. Percentage</p>
                  <p>{selectedCompany.eligibility.minPercentage}%</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Eligible Branches</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCompany.eligibility.branches.map(branch => (
                    <Badge key={branch} variant="outline">
                      {branch}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <p className="text-sm font-medium text-gray-600 mb-2">Selection Process</p>
                <p className="text-sm bg-gray-50 p-3 rounded-lg">
                  {selectedCompany.processDetails}
                </p>
              </div>
              
              {!getApplicationStatus(selectedCompany.id) && selectedCompany.status === 'upcoming' && (
                <div className="flex justify-end pt-4 border-t">
                  <Button onClick={() => handleApply(selectedCompany.id)}>
                    Apply to this Company
                  </Button>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}