import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Checkbox } from '../ui/checkbox';
import { 
  ClipboardList, 
  Search, 
  Filter, 
  Eye, 
  Upload, 
  Download,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  Building2,
  Calendar,
  QrCode,
  FileText
} from 'lucide-react';
import { Company, Student, Application } from '../../App';

interface InterviewReportsProps {
  companies: Company[];
  students: Student[];
  applications: Application[];
  onAddOffer: (offer: any) => void;
}

export function InterviewReports({ companies, students, applications, onAddOffer }: InterviewReportsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [attendanceData, setAttendanceData] = useState<Record<string, boolean>>({});

  const handleSelectStudent = (studentId: string) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleMarkAttendance = (studentId: string) => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: !prev[studentId]
    }));
  };

  const handleUploadResults = () => {
    if (!selectedCompany || selectedStudents.length === 0) return;
    
    selectedStudents.forEach(studentId => {
      const offer = {
        id: Date.now().toString() + studentId,
        studentId: studentId,
        companyId: selectedCompany.id,
        fileUrl: `/offers/${selectedCompany.name}-${studentId}.pdf`,
        uploadedAt: new Date().toISOString()
      };
      onAddOffer(offer);
    });

    alert(`Results uploaded for ${selectedStudents.length} selected students`);
    setSelectedStudents([]);
  };

  const getCompanyApplicants = (companyId: string) => {
    const companyApplications = applications.filter(app => app.companyId === companyId);
    return companyApplications.map(app => {
      const student = students.find(s => s.id === app.studentId);
      return { ...app, student };
    }).filter(item => item.student);
  };

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || company.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
      {/* Header */}
      <div>
        <h1 className="text-3xl">Interview Reports</h1>
        <p className="text-gray-600 mt-1">Manage interviews, attendance, and results</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Drives</p>
                <p className="text-2xl font-bold">{companies.length}</p>
              </div>
              <Building2 className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ongoing</p>
                <p className="text-2xl font-bold">
                  {companies.filter(c => c.status === 'ongoing').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold">
                  {companies.filter(c => c.status === 'completed').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applicants</p>
                <p className="text-2xl font-bold">{applications.length}</p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Companies Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5" />
            Interview Management
          </CardTitle>
          <CardDescription>
            Manage interviews and track results for each company drive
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
                <SelectItem value="all">All Drives</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Drive Date</TableHead>
                  <TableHead>Applicants</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCompanies.map(company => {
                  const applicants = getCompanyApplicants(company.id);
                  
                  return (
                    <TableRow key={company.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{company.name}</p>
                          <p className="text-sm text-gray-600">{company.industry}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          <span>{new Date(company.driveDate).toLocaleDateString()}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {applicants.length} Students
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(company.status)}>
                          {company.status}
                        </Badge>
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
                              Manage
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredCompanies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                      No companies found matching your criteria
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Interview Management Dialog */}
      {selectedCompany && (
        <Dialog>
          <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedCompany.name} - Interview Management</DialogTitle>
              <DialogDescription>
                Manage attendance and upload results for this drive
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Company Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-600">Drive Date</p>
                  <p>{new Date(selectedCompany.driveDate).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Package</p>
                  <p>₹{(selectedCompany.package / 100000).toFixed(1)} Lakhs</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Status</p>
                  <Badge variant={getStatusColor(selectedCompany.status)}>
                    {selectedCompany.status}
                  </Badge>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 flex-wrap">
                <Button size="sm" variant="outline">
                  <QrCode className="h-4 w-4 mr-2" />
                  Generate QR Code
                </Button>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Applicant List
                </Button>
                <Button size="sm" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Interview Schedule
                </Button>
              </div>

              {/* Applicants List */}
              <div>
                <h4 className="font-medium mb-4">
                  Applicant List ({getCompanyApplicants(selectedCompany.id).length} students)
                </h4>
                
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Select</TableHead>
                      <TableHead>Student</TableHead>
                      <TableHead>Branch</TableHead>
                      <TableHead>Percentage</TableHead>
                      <TableHead>Attendance</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCompanyApplicants(selectedCompany.id).map(({ student, ...application }) => (
                      <TableRow key={application.id}>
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
                        <TableCell>
                          <Badge variant={student.percentage >= 80 ? "default" : "secondary"}>
                            {student.percentage}%
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant={attendanceData[student.id] ? "default" : "outline"}
                            onClick={() => handleMarkAttendance(student.id)}
                          >
                            {attendanceData[student.id] ? (
                              <>
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Present
                              </>
                            ) : (
                              <>
                                <XCircle className="h-4 w-4 mr-1" />
                                Absent
                              </>
                            )}
                          </Button>
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            application.status === 'selected' ? 'default' :
                            application.status === 'shortlisted' ? 'secondary' :
                            application.status === 'rejected' ? 'destructive' : 'outline'
                          }>
                            {application.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Results Upload */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-4">Upload Results</h4>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <p className="text-sm text-gray-600">
                      {selectedStudents.length} students selected for offer letters
                    </p>
                    {selectedStudents.length > 0 && (
                      <Button onClick={handleUploadResults}>
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Offer Letters
                      </Button>
                    )}
                  </div>
                  
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600 mb-2">Upload bulk offer letters</p>
                    <p className="text-xs text-gray-500">PDF files, max 10MB each</p>
                    <Button size="sm" className="mt-2">
                      Choose Files
                    </Button>
                  </div>
                </div>
              </div>

              {/* Interview Feedback */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Interview Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-2">Technical Round Results</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Passed</span>
                          <span className="font-medium">12 students</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Failed</span>
                          <span className="font-medium">3 students</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-2">HR Round Results</p>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Selected</span>
                          <span className="font-medium">8 students</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Waiting List</span>
                          <span className="font-medium">2 students</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <Button size="sm" variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export Interview Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}