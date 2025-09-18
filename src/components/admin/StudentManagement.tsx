import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { MultiSelectTable, TableColumn, BulkAction } from '../ui/multi-select-table';
import { ExportZip, createStudentExportItems } from '../ui/export-zip';

interface StudentManagementProps {
  students: Student[];
  onUpdateStudent: (student: Student) => void;
}

export function StudentManagement({ students, onUpdateStudent }: StudentManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const handleApprove = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      onUpdateStudent({ ...student, isApproved: true });
    }
  };

  const handleReject = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      onUpdateStudent({ ...student, isApproved: false });
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBranch = branchFilter === 'all' || student.branch === branchFilter;
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'approved' && student.isApproved) ||
                         (statusFilter === 'pending' && !student.isApproved);
    
    return matchesSearch && matchesBranch && matchesStatus;
  });

  const branches = [...new Set(students.map(s => s.branch))];

  // Define table columns
  const columns: TableColumn<Student>[] = [
    {
      key: 'student',
      label: 'Student',
      render: (student) => (
        <div>
          <p className="font-medium">{student.name}</p>
          <p className="text-sm text-gray-600">{student.email}</p>
          <p className="text-sm text-gray-500">{student.contact}</p>
        </div>
      ),
      sortable: true
    },
    {
      key: 'branch',
      label: 'Branch',
      render: (student) => student.branch,
      sortable: true
    },
    {
      key: 'percentage',
      label: 'Percentage',
      render: (student) => (
        <Badge variant={student.percentage >= 80 ? "default" : student.percentage >= 70 ? "secondary" : "outline"}>
          {student.percentage}%
        </Badge>
      ),
      sortable: true
    },
    {
      key: 'profileComplete',
      label: 'Profile Status',
      render: (student) => (
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          <span className="text-sm">{student.profileComplete}% Complete</span>
        </div>
      )
    },
    {
      key: 'isApproved',
      label: 'Approval Status',
      render: (student) => (
        <Badge variant={student.isApproved ? "default" : "secondary"}>
          {student.isApproved ? "Approved" : "Pending"}
        </Badge>
      )
    }
  ];

  // Define bulk actions
  const bulkActions: BulkAction<Student>[] = [
    {
      label: 'Bulk Approve',
      icon: CheckCircle,
      action: (selectedStudents) => {
        selectedStudents.forEach(student => {
          if (!student.isApproved) {
            onUpdateStudent({ ...student, isApproved: true });
          }
        });
        alert(`Approved ${selectedStudents.filter(s => !s.isApproved).length} students`);
      },
      variant: 'default'
    },
    {
      label: 'Export Selected',
      icon: Download,
      action: (selectedStudents) => {
        console.log('Exporting students:', selectedStudents);
        alert(`Exporting ${selectedStudents.length} student profiles...`);
      },
      variant: 'outline'
    },
    {
      label: 'Send Email',
      icon: Mail,
      action: (selectedStudents) => {
        alert(`Sending email to ${selectedStudents.length} students...`);
      },
      variant: 'outline'
    }
  ];

  // Define filters for the table
  const tableFilters = [
    {
      key: 'branch' as keyof Student,
      label: 'Branch',
      options: [
        ...branches.map(branch => ({ value: branch, label: branch }))
      ]
    },
    {
      key: 'isApproved' as keyof Student,
      label: 'Status',
      options: [
        { value: 'true', label: 'Approved' },
        { value: 'false', label: 'Pending' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Student Management</h1>
          <p className="text-gray-600 mt-1">Manage student profiles and approvals</p>
        </div>
        <ExportZip
          items={students.flatMap(student => createStudentExportItems(student))}
          filename="all_student_profiles.zip"
        >
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
        </ExportZip>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-2xl font-bold">{students.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-2xl font-bold">{students.filter(s => s.isApproved).length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Approval</p>
                <p className="text-2xl font-bold">{students.filter(s => !s.isApproved).length}</p>
              </div>
              <XCircle className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Percentage</p>
                <p className="text-2xl font-bold">
                  {(students.reduce((sum, s) => sum + s.percentage, 0) / students.length).toFixed(1)}%
                </p>
              </div>
              <Award className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            All Students
          </CardTitle>
          <CardDescription>
            View and manage all student profiles
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={branchFilter} onValueChange={setBranchFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                {branches.map(branch => (
                  <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <MultiSelectTable
            data={filteredStudents}
            columns={columns}
            bulkActions={bulkActions}
            filters={tableFilters}
            searchFields={['name', 'email']}
            getItemId={(student) => student.id}
            onItemSelect={setSelectedStudent}
            searchPlaceholder="Search students..."
            pageSize={10}
          />
        </CardContent>
      </Card>

      {/* Student Details Dialog */}
      {selectedStudent && (
        <Dialog>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Student Profile - {selectedStudent.name}</DialogTitle>
              <DialogDescription>
                Detailed view of student information
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Personal Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{selectedStudent.contact}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                      <span className="text-sm">{selectedStudent.address}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Date of Birth: </span>
                      <span>{new Date(selectedStudent.dob).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Academic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{selectedStudent.branch}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Percentage: </span>
                      <Badge variant={selectedStudent.percentage >= 80 ? "default" : "secondary"}>
                        {selectedStudent.percentage}%
                      </Badge>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Profile Completion: </span>
                      <span>{selectedStudent.profileComplete}%</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Registration Date: </span>
                      <span>{new Date(selectedStudent.createdAt).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Skills & Certifications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent.skills.map((skill, index) => (
                        <Badge key={index} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                      {selectedStudent.skills.length === 0 && (
                        <span className="text-sm text-gray-500">No skills added</span>
                      )}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Certifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent.certifications.map((cert, index) => (
                        <Badge key={index} variant="secondary">
                          {cert}
                        </Badge>
                      ))}
                      {selectedStudent.certifications.length === 0 && (
                        <span className="text-sm text-gray-500">No certifications added</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Experience */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Training & Experience</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">
                    {selectedStudent.training || "No training or experience information provided"}
                  </p>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex justify-between pt-4 border-t">
                <div className="flex gap-2">
                  {!selectedStudent.isApproved && (
                    <Button onClick={() => handleApprove(selectedStudent.id)}>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Approve Profile
                    </Button>
                  )}
                  <Button variant="outline">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>
                
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Profile
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}