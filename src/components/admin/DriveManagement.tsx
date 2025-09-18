import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Checkbox } from '../ui/checkbox';
import { 
  Calendar, 
  Eye, 
  Users, 
  FileText, 
  Upload, 
  Bell,
  Search,
  Filter,
  CheckCircle,
  QrCode,
  Download
} from 'lucide-react';
import { Company, Student, Application, OfferLetter } from '../../App';

interface DriveManagementProps {
  companies: Company[];
  students: Student[];
  applications: Application[];
  onUpdateCompany: (company: Company) => void;
  onAddOffer: (offer: OfferLetter) => void;
}

export function DriveManagement({ 
  companies, 
  students, 
  applications, 
  onUpdateCompany, 
  onAddOffer 
}: DriveManagementProps) {
  const [selectedDrive, setSelectedDrive] = useState<Company | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [attendanceMarked, setAttendanceMarked] = useState<Record<string, boolean>>({});

  const getEligibleStudents = (company: Company) => {
    return students.filter(student => 
      student.isApproved &&
      company.eligibility.branches.includes(student.branch) &&
      student.percentage >= company.eligibility.minPercentage
    );
  };

  const getApplicants = (companyId: string) => {
    return applications.filter(app => app.companyId === companyId);
  };

  const filteredCompanies = companies.filter(company => {
    const matchesStatus = filterStatus === 'all' || company.status === filterStatus;
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleNotifyStudents = (company: Company) => {
    const eligibleStudents = getEligibleStudents(company);
    alert(`Notification sent to ${eligibleStudents.length} eligible students for ${company.name}`);
  };

  const handleMarkAttendance = (studentId: string) => {
    setAttendanceMarked(prev => ({
      ...prev,
      [studentId]: !prev[studentId]
    }));
  };

  const handleSelectStudent = (studentId: string) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleUploadOffers = () => {
    if (!selectedDrive || selectedStudents.length === 0) return;
    
    selectedStudents.forEach(studentId => {
      const offer: OfferLetter = {
        id: Date.now().toString() + studentId,
        studentId: studentId,
        companyId: selectedDrive.id,
        fileUrl: `/offers/${selectedDrive.name}-${studentId}.pdf`,
        uploadedAt: new Date().toISOString()
      };
      onAddOffer(offer);
    });

    alert(`Offer letters uploaded for ${selectedStudents.length} selected students`);
    setSelectedStudents([]);
  };

  const getStatusColor = (status: Company['status']) => {
    switch (status) {
      case 'upcoming': return 'default';
      case 'ongoing': return 'secondary';
      case 'completed': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Drive Management
          </CardTitle>
          <CardDescription>
            Manage placement drives, notify students, and track results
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
            
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Drives</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Drives Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Eligible Students</TableHead>
                  <TableHead>Applicants</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCompanies.map(company => {
                  const eligibleCount = getEligibleStudents(company).length;
                  const applicantCount = getApplicants(company.id).length;
                  
                  return (
                    <TableRow key={company.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{company.name}</p>
                          <p className="text-sm text-gray-600">{company.industry}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        ₹{(company.package / 100000).toFixed(1)}L
                      </TableCell>
                      <TableCell>
                        {new Date(company.driveDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{eligibleCount}</TableCell>
                      <TableCell>{applicantCount}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(company.status)}>
                          {company.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => setSelectedDrive(company)}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>{company.name} - Drive Details</DialogTitle>
                                <DialogDescription>
                                  Manage applicants and results for this drive
                                </DialogDescription>
                              </DialogHeader>
                              
                              <div className="space-y-6">
                                {/* Drive Info */}
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <p className="text-sm font-medium">Package</p>
                                    <p className="text-lg">₹{(company.package / 100000).toFixed(1)} Lakhs</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">Date & Time</p>
                                    <p>{new Date(company.driveDate).toLocaleString()}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">Process</p>
                                    <p className="text-sm text-gray-600">{company.processDetails}</p>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">Eligible Branches</p>
                                    <p className="text-sm text-gray-600">
                                      {company.eligibility.branches.join(', ')}
                                    </p>
                                  </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 flex-wrap">
                                  <Button 
                                    size="sm" 
                                    onClick={() => handleNotifyStudents(company)}
                                  >
                                    <Bell className="h-4 w-4 mr-2" />
                                    Notify Students
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <QrCode className="h-4 w-4 mr-2" />
                                    Generate QR
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <Download className="h-4 w-4 mr-2" />
                                    Export List
                                  </Button>
                                </div>

                                {/* Applicant List */}
                                <div>
                                  <h4 className="font-medium mb-4">Final Applicant List</h4>
                                  <Table>
                                    <TableHeader>
                                      <TableRow>
                                        <TableHead>Select</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Branch</TableHead>
                                        <TableHead>Percentage</TableHead>
                                        <TableHead>Attendance</TableHead>
                                      </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                      {getEligibleStudents(company).map(student => (
                                        <TableRow key={student.id}>
                                          <TableCell>
                                            <Checkbox
                                              checked={selectedStudents.includes(student.id)}
                                              onCheckedChange={() => handleSelectStudent(student.id)}
                                            />
                                          </TableCell>
                                          <TableCell>
                                            <div>
                                              <p className="font-medium">{student.name}</p>
                                              <p className="text-sm text-gray-600">{student.email}</p>
                                            </div>
                                          </TableCell>
                                          <TableCell>{student.branch}</TableCell>
                                          <TableCell>{student.percentage}%</TableCell>
                                          <TableCell>
                                            <Button
                                              size="sm"
                                              variant={attendanceMarked[student.id] ? "default" : "outline"}
                                              onClick={() => handleMarkAttendance(student.id)}
                                            >
                                              {attendanceMarked[student.id] ? (
                                                <>
                                                  <CheckCircle className="h-4 w-4 mr-1" />
                                                  Present
                                                </>
                                              ) : (
                                                'Mark Present'
                                              )}
                                            </Button>
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                </div>

                                {/* Result Upload */}
                                {selectedStudents.length > 0 && (
                                  <div className="border-t pt-4">
                                    <h4 className="font-medium mb-4">Upload Results</h4>
                                    <div className="flex items-center gap-4">
                                      <p className="text-sm text-gray-600">
                                        {selectedStudents.length} students selected
                                      </p>
                                      <Button onClick={handleUploadOffers}>
                                        <Upload className="h-4 w-4 mr-2" />
                                        Upload Offer Letters
                                      </Button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
                          
                          {company.status === 'upcoming' && (
                            <Button 
                              size="sm"
                              onClick={() => handleNotifyStudents(company)}
                            >
                              <Bell className="h-4 w-4 mr-1" />
                              Notify
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredCompanies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                      No drives found matching your criteria
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}