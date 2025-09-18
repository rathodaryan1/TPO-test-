import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { MultiSelectTable, TableColumn, BulkAction } from '../ui/multi-select-table';
import { ExportZip, createStudentExportItems } from '../ui/export-zip';
import { 
  Users, 
  ClipboardCheck, 
  CheckCircle, 
  XCircle, 
  Clock,
  GraduationCap,
  Award,
  FileText,
  Mail,
  Download,
  Eye
} from 'lucide-react';
import { Student, User, Faculty } from '../../App';

interface FacultyDashboardProps {
  activeTab: string;
  user: User;
  faculty?: Faculty;
  students: Student[];
  onUpdateStudent: (student: Student) => void;
}

export function FacultyDashboard({ 
  activeTab, 
  user, 
  faculty, 
  students, 
  onUpdateStudent 
}: FacultyDashboardProps) {
  // Filter students assigned to this faculty
  const assignedStudents = students.filter(student => 
    faculty?.assignedStudents.includes(student.id) || 
    student.mentorId === user.id
  );

  const pendingApprovals = assignedStudents.filter(student => !student.isApproved);
  const approvedStudents = assignedStudents.filter(student => student.isApproved);

  const handleApproveStudent = (studentIds: string[]) => {
    studentIds.forEach(id => {
      const student = students.find(s => s.id === id);
      if (student && !student.isApproved) {
        onUpdateStudent({ ...student, isApproved: true });
      }
    });
  };

  const handleRejectStudent = (studentIds: string[]) => {
    studentIds.forEach(id => {
      const student = students.find(s => s.id === id);
      if (student) {
        onUpdateStudent({ ...student, isApproved: false });
      }
    });
  };

  // Table columns for student management
  const studentColumns: TableColumn<Student>[] = [
    {
      key: 'student',
      label: 'Student',
      render: (student) => (
        <div>
          <p className="font-medium">{student.name}</p>
          <p className="text-sm text-gray-600">{student.email}</p>
          <p className="text-sm text-gray-500">{student.branch}</p>
        </div>
      ),
      sortable: true
    },
    {
      key: 'percentage',
      label: 'Academic Performance',
      render: (student) => (
        <div className="space-y-1">
          <Badge variant={student.percentage >= 80 ? "default" : student.percentage >= 70 ? "secondary" : "outline"}>
            {student.percentage}%
          </Badge>
          <div className="text-xs text-gray-500">
            {student.semesterMarks.length} semesters
          </div>
        </div>
      ),
      sortable: true
    },
    {
      key: 'profileComplete',
      label: 'Profile Status',
      render: (student) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm">{student.profileComplete}% Complete</span>
          </div>
          <Badge variant={student.isApproved ? "default" : "secondary"}>
            {student.isApproved ? "Approved" : "Pending"}
          </Badge>
        </div>
      )
    },
    {
      key: 'skills',
      label: 'Skills & Certifications',
      render: (student) => (
        <div className="space-y-1">
          <div className="text-sm">
            <span className="font-medium">{student.skills.length}</span> skills
          </div>
          <div className="text-sm text-gray-500">
            <span className="font-medium">{student.certifications.length}</span> certifications
          </div>
        </div>
      )
    }
  ];

  // Bulk actions for students
  const bulkActions: BulkAction<Student>[] = [
    {
      label: 'Approve Selected',
      icon: CheckCircle,
      action: (students) => handleApproveStudent(students.map(s => s.id)),
      variant: 'default'
    },
    {
      label: 'Request Changes',
      icon: XCircle,
      action: (students) => handleRejectStudent(students.map(s => s.id)),
      variant: 'destructive'
    },
    {
      label: 'Send Email',
      icon: Mail,
      action: (students) => {
        alert(`Sending email to ${students.length} students...`);
      },
      variant: 'outline'
    },
    {
      label: 'Export Profiles',
      icon: Download,
      action: (students) => {
        alert(`Exporting ${students.length} student profiles...`);
      },
      variant: 'outline'
    }
  ];

  const renderDashboardContent = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Faculty Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back, {user.name}! Manage your assigned students and approvals.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Assigned Students</p>
                <p className="text-2xl font-bold">{assignedStudents.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Approvals</p>
                <p className="text-2xl font-bold">{pendingApprovals.length}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Approved Students</p>
                <p className="text-2xl font-bold">{approvedStudents.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Performance</p>
                <p className="text-2xl font-bold">
                  {assignedStudents.length > 0 
                    ? (assignedStudents.reduce((sum, s) => sum + s.percentage, 0) / assignedStudents.length).toFixed(1)
                    : 0
                  }%
                </p>
              </div>
              <Award className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Pending Approvals
            </CardTitle>
            <CardDescription>
              Students waiting for profile approval
            </CardDescription>
          </CardHeader>
          <CardContent>
            {pendingApprovals.length > 0 ? (
              <div className="space-y-3">
                {pendingApprovals.slice(0, 5).map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-gray-600">{student.branch}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {student.profileComplete}% Complete
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleApproveStudent([student.id])}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                    </div>
                  </div>
                ))}
                {pendingApprovals.length > 5 && (
                  <Button variant="outline" className="w-full">
                    View All {pendingApprovals.length} Pending
                  </Button>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No pending approvals</p>
                <p className="text-sm">All students have been reviewed</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              Top Performers
            </CardTitle>
            <CardDescription>
              Highest performing students in your mentoring
            </CardDescription>
          </CardHeader>
          <CardContent>
            {assignedStudents.length > 0 ? (
              <div className="space-y-3">
                {assignedStudents
                  .sort((a, b) => b.percentage - a.percentage)
                  .slice(0, 5)
                  .map((student, index) => (
                    <div key={student.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-gray-600">{student.branch}</p>
                      </div>
                      <Badge variant="default">
                        {student.percentage}%
                      </Badge>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No students assigned yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderStudentsContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">My Students</h1>
          <p className="text-gray-600 mt-1">Manage your assigned students</p>
        </div>
        <ExportZip
          items={assignedStudents.flatMap(student => createStudentExportItems(student))}
          filename="student_profiles.zip"
        >
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
        </ExportZip>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Assigned Students ({assignedStudents.length})
          </CardTitle>
          <CardDescription>
            Students under your mentoring and guidance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MultiSelectTable
            data={assignedStudents}
            columns={studentColumns}
            bulkActions={bulkActions}
            searchFields={['name', 'email']}
            getItemId={(student) => student.id}
            searchPlaceholder="Search students..."
            pageSize={10}
            filters={[
              {
                key: 'branch' as keyof Student,
                label: 'Branch',
                options: [
                  ...new Set(assignedStudents.map(s => s.branch))
                ].map(branch => ({ value: branch, label: branch }))
              },
              {
                key: 'isApproved' as keyof Student,
                label: 'Status',
                options: [
                  { value: 'true', label: 'Approved' },
                  { value: 'false', label: 'Pending' }
                ]
              }
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );

  const renderApprovalsContent = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Profile Approvals</h1>
        <p className="text-gray-600 mt-1">Review and approve student profile changes</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5" />
            Pending Profile Approvals ({pendingApprovals.length})
          </CardTitle>
          <CardDescription>
            Students waiting for profile approval
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MultiSelectTable
            data={pendingApprovals}
            columns={studentColumns}
            bulkActions={bulkActions}
            searchFields={['name', 'email']}
            getItemId={(student) => student.id}
            searchPlaceholder="Search pending approvals..."
            pageSize={10}
          />
        </CardContent>
      </Card>
    </div>
  );

  switch (activeTab) {
    case 'students':
      return renderStudentsContent();
    case 'approvals':
      return renderApprovalsContent();
    case 'mentoring':
      return (
        <div className="space-y-6">
          <h1 className="text-3xl">Mentoring</h1>
          <p className="text-gray-600">Mentoring tools and resources coming soon...</p>
        </div>
      );
    case 'settings':
      return (
        <div className="space-y-6">
          <h1 className="text-3xl">Settings</h1>
          <p className="text-gray-600">Faculty settings and preferences coming soon...</p>
        </div>
      );
    default:
      return renderDashboardContent();
  }
}