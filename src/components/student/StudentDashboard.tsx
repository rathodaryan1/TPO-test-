import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { 
  User, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Building2, 
  Calendar,
  DollarSign,
  Download,
  ExternalLink,
  Bell
} from 'lucide-react';
import { User as UserType, Student, Company, Application, OfferLetter } from '../../App';
import { StudentProfile } from './StudentProfile';
import { StudentApplications } from './StudentApplications';
import { OfferLetters } from './OfferLetters';
import { StudentNotifications } from './StudentNotifications';

interface StudentDashboardProps {
  activeTab: string;
  user: UserType;
  student?: Student;
  companies: Company[];
  applications: Application[];
  offers: OfferLetter[];
  onUpdateStudent: (student: Student) => void;
  onApply: (application: Application) => void;
}

export function StudentDashboard({ 
  activeTab,
  user, 
  student, 
  companies, 
  applications, 
  offers, 
  onUpdateStudent, 
  onApply 
}: StudentDashboardProps) {
  // Render different components based on active tab
  if (activeTab === 'profile' && student) {
    return <StudentProfile student={student} onUpdateStudent={onUpdateStudent} />;
  }
  
  if (activeTab === 'applications') {
    return <StudentApplications companies={companies} applications={applications} onApply={onApply} />;
  }
  
  if (activeTab === 'offers') {
    return <OfferLetters offers={offers} companies={companies} />;
  }
  
  if (activeTab === 'notifications') {
    return <StudentNotifications />;
  }

  // Default dashboard view
  const handleApply = (companyId: string) => {
    if (!student) return;
    
    const application: Application = {
      id: Date.now().toString(),
      studentId: student.id,
      companyId: companyId,
      status: 'applied',
      appliedAt: new Date().toISOString()
    };
    
    onApply(application);
  };

  const getEligibleCompanies = () => {
    if (!student) return [];
    return companies.filter(company => 
      company.eligibility.branches.includes(student.branch) &&
      student.percentage >= company.eligibility.minPercentage &&
      company.status === 'upcoming'
    );
  };

  const getApplicationStatus = (companyId: string) => {
    return applications.find(app => app.companyId === companyId);
  };

  const eligibleCompanies = getEligibleCompanies();
  const notifications = [
    { id: 1, message: 'New company drive: TechCorp Solutions', time: '2 hours ago', type: 'info' },
    { id: 2, message: 'Profile approval pending', time: '1 day ago', type: 'warning' },
    { id: 3, message: 'Interview scheduled for DataFlow Analytics', time: '3 days ago', type: 'success' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 mt-1">Manage your profile and track your applications</p>
        </div>
        <Button>
          <User className="h-4 w-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Profile Status & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Completion */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Profile Completion</span>
                <span>{student?.profileComplete || 0}%</span>
              </div>
              <Progress value={student?.profileComplete || 0} className="h-2" />
            </div>
            
            <div className="flex items-center gap-2">
              {student?.isApproved ? (
                <>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-green-600">Profile Approved</span>
                </>
              ) : (
                <>
                  <Clock className="h-4 w-4 text-orange-500" />
                  <span className="text-sm text-orange-600">Approval Pending</span>
                </>
              )}
            </div>

            {(student?.profileComplete || 0) < 100 && (
              <Button size="sm" variant="outline" className="w-full">
                Complete Profile
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Application Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Applications</span>
              <span className="font-medium">{applications.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Offers Received</span>
              <span className="font-medium">{offers.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Eligible Drives</span>
              <span className="font-medium">{eligibleCompanies.length}</span>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Recent Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.slice(0, 3).map(notification => (
              <div key={notification.id} className="flex items-start gap-2 p-2 bg-gray-50 rounded-lg">
                {notification.type === 'info' && <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />}
                {notification.type === 'warning' && <Clock className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />}
                {notification.type === 'success' && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />}
                <div className="flex-1 min-w-0">
                  <p className="text-sm">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Available Job Drives */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Available Job Drives
          </CardTitle>
          <CardDescription>
            Companies you're eligible to apply for based on your profile
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Drive Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {eligibleCompanies.map(company => {
                  const applicationStatus = getApplicationStatus(company.id);
                  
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
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span>{(company.package / 100000).toFixed(1)}L</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 text-blue-600" />
                          <span>{new Date(company.driveDate).toLocaleDateString()}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {applicationStatus ? (
                          <Badge variant={
                            applicationStatus.status === 'applied' ? 'secondary' :
                            applicationStatus.status === 'shortlisted' ? 'default' :
                            applicationStatus.status === 'selected' ? 'default' : 'destructive'
                          }>
                            {applicationStatus.status}
                          </Badge>
                        ) : (
                          <Badge variant="outline">Not Applied</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {!applicationStatus ? (
                          <Button size="sm" onClick={() => handleApply(company.id)}>
                            Apply Now
                          </Button>
                        ) : (
                          <Button size="sm" variant="outline">
                            <ExternalLink className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
                {eligibleCompanies.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                      No eligible job drives available at the moment
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Offer Letters */}
      {offers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Offer Letters
            </CardTitle>
            <CardDescription>
              Download your offer letters from selected companies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {offers.map(offer => {
                const company = companies.find(c => c.id === offer.companyId);
                return (
                  <div key={offer.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">{company?.name}</p>
                        <p className="text-sm text-gray-600">
                          Uploaded on {new Date(offer.uploadedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}