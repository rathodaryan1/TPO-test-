import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  Users, 
  Building2, 
  Calendar, 
  Award, 
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { Student, Company, Application, OfferLetter } from '../../App';
import { CompanyEntryForm } from './CompanyEntryForm';
import { DriveManagement } from './DriveManagement';
import { AnalyticsDashboard } from './AnalyticsDashboard';
import { StudentManagement } from './StudentManagement';
import { InterviewReports } from './InterviewReports';
import { AdminSettings } from './AdminSettings';

interface AdminDashboardProps {
  activeTab: string;
  students: Student[];
  companies: Company[];
  applications: Application[];
  offers: OfferLetter[];
  onUpdateStudent: (student: Student) => void;
  onAddCompany: (company: Company) => void;
  onUpdateCompany: (company: Company) => void;
  onAddOffer: (offer: OfferLetter) => void;
}

export function AdminDashboard({ 
  activeTab,
  students, 
  companies, 
  applications, 
  offers,
  onUpdateStudent, 
  onAddCompany, 
  onUpdateCompany, 
  onAddOffer 
}: AdminDashboardProps) {
  // Render different components based on active tab
  if (activeTab === 'students') {
    return <StudentManagement students={students} onUpdateStudent={onUpdateStudent} />;
  }
  
  if (activeTab === 'companies') {
    return <CompanyEntryForm onAddCompany={onAddCompany} />;
  }
  
  if (activeTab === 'drives') {
    return <DriveManagement 
      companies={companies}
      students={students}
      applications={applications}
      onUpdateCompany={onUpdateCompany}
      onAddOffer={onAddOffer}
    />;
  }
  
  if (activeTab === 'interviews') {
    return <InterviewReports 
      companies={companies}
      students={students}
      applications={applications}
      onAddOffer={onAddOffer}
    />;
  }
  
  if (activeTab === 'analytics') {
    return <AnalyticsDashboard 
      students={students}
      companies={companies}
      applications={applications}
      offers={offers}
    />;
  }
  
  if (activeTab === 'settings') {
    return <AdminSettings />;
  }

  // Default dashboard overview
  const handleApproveStudent = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      onUpdateStudent({ ...student, isApproved: true });
    }
  };

  const handleRejectStudent = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (student) {
      onUpdateStudent({ ...student, isApproved: false });
    }
  };

  // Calculate stats
  const totalStudents = students.length;
  const activeDrives = companies.filter(c => c.status === 'upcoming' || c.status === 'ongoing').length;
  const selectedStudents = applications.filter(a => a.status === 'selected').length;
  const offersGenerated = offers.length;
  const pendingApprovals = students.filter(s => !s.isApproved).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl">TPO Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Manage students, companies, and placement drives</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              {pendingApprovals} pending approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Drives</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeDrives}</div>
            <p className="text-xs text-muted-foreground">
              {companies.filter(c => c.status === 'upcoming').length} upcoming
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Selected Students</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{selectedStudents}</div>
            <p className="text-xs text-muted-foreground">
              {totalStudents > 0 ? ((selectedStudents / totalStudents) * 100).toFixed(1) : 0}% placement rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Offers Generated</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{offersGenerated}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium">New student registration</p>
                  <p className="text-xs text-gray-600">Priya Patel submitted profile for approval</p>
                </div>
                <Badge variant="secondary">2 hours ago</Badge>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium">Drive completed</p>
                  <p className="text-xs text-gray-600">TechCorp Solutions drive ended with 5 selections</p>
                </div>
                <Badge variant="secondary">1 day ago</Badge>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-sm font-medium">Approval pending</p>
                  <p className="text-xs text-gray-600">{pendingApprovals} student profiles need review</p>
                </div>
                <Badge variant="secondary">3 days ago</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Overview</CardTitle>
            <CardDescription>Key metrics at a glance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Placement Rate</span>
              <span className="font-medium">{totalStudents > 0 ? ((selectedStudents / totalStudents) * 100).toFixed(1) : 0}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Active Drives</span>
              <span className="font-medium">{activeDrives}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Pending Approvals</span>
              <span className="font-medium">{pendingApprovals}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Avg Package</span>
              <span className="font-medium">
                ₹{companies.length > 0 ? (companies.reduce((sum, c) => sum + c.package, 0) / companies.length / 100000).toFixed(1) : 0}L
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Student Approval Queue */}
      {pendingApprovals > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Student Approval Queue
            </CardTitle>
            <CardDescription>
              Students waiting for profile approval
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Percentage</TableHead>
                  <TableHead>Registered</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.filter(s => !s.isApproved).map(student => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{student.name}</p>
                        <p className="text-sm text-gray-600">{student.email}</p>
                      </div>
                    </TableCell>
                    <TableCell>{student.branch}</TableCell>
                    <TableCell>{student.percentage}%</TableCell>
                    <TableCell>
                      {new Date(student.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => handleApproveStudent(student.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleRejectStudent(student.id)}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}