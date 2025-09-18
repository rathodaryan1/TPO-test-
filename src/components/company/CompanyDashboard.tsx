import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { MultiSelectTable, TableColumn, BulkAction } from '../ui/multi-select-table';
import { 
  Building2, 
  Calendar, 
  Users, 
  ClipboardList,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  FileText,
  Mail,
  Phone,
  Globe,
  MapPin,
  Edit,
  Save
} from 'lucide-react';
import { Student, User, Company, Application } from '../../App';

interface CompanyDashboardProps {
  activeTab: string;
  user: User;
  company?: Company;
  students: Student[];
  applications: Application[];
  onUpdateCompany?: (company: Company) => void;
  onAddDrive?: (drive: any) => void;
}

export function CompanyDashboard({ 
  activeTab, 
  user, 
  company, 
  students, 
  applications,
  onUpdateCompany,
  onAddDrive
}: CompanyDashboardProps) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: company?.name || '',
    industry: company?.industry || '',
    description: company?.description || '',
    contactPerson: company?.contactPerson || '',
    contactEmail: company?.contactEmail || '',
    contactPhone: company?.contactPhone || '',
    address: company?.address || '',
    website: company?.website || ''
  });

  // Mock company drives data
  const companyDrives = [
    {
      id: '1',
      title: 'Software Engineer - 2024',
      status: 'upcoming' as const,
      applicants: 45,
      selected: 0,
      date: '2024-10-15'
    },
    {
      id: '2',
      title: 'Data Analyst - 2024',
      status: 'ongoing' as const,
      applicants: 32,
      selected: 8,
      date: '2024-09-20'
    }
  ];

  const applicantStudents = students.filter(student => 
    applications.some(app => app.studentId === student.id)
  );

  const selectedStudents = applicantStudents.filter(student =>
    applications.some(app => app.studentId === student.id && app.status === 'selected')
  );

  const handleSaveProfile = () => {
    if (company && onUpdateCompany) {
      const updatedCompany: Company = {
        ...company,
        ...profileData
      };
      onUpdateCompany(updatedCompany);
    }
    setIsEditingProfile(false);
  };

  // Table columns for applications
  const applicationColumns: TableColumn<Student>[] = [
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
            CGPA: {student.semesterMarks.length > 0 
              ? (student.semesterMarks.reduce((sum, sem) => sum + sem.cgpa, 0) / student.semesterMarks.length).toFixed(2)
              : 'N/A'
            }
          </div>
        </div>
      ),
      sortable: true
    },
    {
      key: 'skills',
      label: 'Skills',
      render: (student) => (
        <div className="space-y-1">
          <div className="flex flex-wrap gap-1">
            {student.skills.slice(0, 3).map(skill => (
              <Badge key={skill} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
            {student.skills.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{student.skills.length - 3} more
              </Badge>
            )}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Application Status',
      render: (student) => {
        const application = applications.find(app => app.studentId === student.id);
        const status = application?.status || 'applied';
        const variants = {
          applied: 'secondary' as const,
          shortlisted: 'outline' as const,
          selected: 'default' as const,
          rejected: 'destructive' as const
        };
        return (
          <Badge variant={variants[status]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        );
      }
    }
  ];

  const renderDashboardContent = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Company Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Manage your recruitment drives and applications.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Drives</p>
                <p className="text-2xl font-bold">{companyDrives.filter(d => d.status === 'ongoing').length}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold">{applicantStudents.length}</p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Selected Students</p>
                <p className="text-2xl font-bold">{selectedStudents.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold">
                  {applicantStudents.filter(student =>
                    applications.some(app => app.studentId === student.id && app.status === 'applied')
                  ).length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Drives */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Recent Drives
          </CardTitle>
          <CardDescription>
            Your latest recruitment drives and their status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {companyDrives.map((drive) => (
              <div key={drive.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <h4 className="font-medium">{drive.title}</h4>
                  <p className="text-sm text-gray-600">Date: {new Date(drive.date).toLocaleDateString()}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span>{drive.applicants} applications</span>
                    <span>{drive.selected} selected</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={
                    drive.status === 'upcoming' ? 'secondary' :
                    drive.status === 'ongoing' ? 'default' : 'outline'
                  }>
                    {drive.status.charAt(0).toUpperCase() + drive.status.slice(1)}
                  </Badge>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderProfileContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl">Company Profile</h1>
          <p className="text-gray-600 mt-1">Manage your company information and details</p>
        </div>
        {!isEditingProfile && (
          <Button onClick={() => setIsEditingProfile(true)}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Company Information
          </CardTitle>
          <CardDescription>
            Basic information about your company
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isEditingProfile ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Company Name *</Label>
                  <Input
                    id="name"
                    value={profileData.name}
                    onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter company name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="industry">Industry *</Label>
                  <Select 
                    value={profileData.industry} 
                    onValueChange={(value) => setProfileData(prev => ({ ...prev, industry: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Software Development">Software Development</SelectItem>
                      <SelectItem value="Data Science">Data Science</SelectItem>
                      <SelectItem value="Consulting">Consulting</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="Healthcare">Healthcare</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactPerson">Contact Person *</Label>
                  <Input
                    id="contactPerson"
                    value={profileData.contactPerson}
                    onChange={(e) => setProfileData(prev => ({ ...prev, contactPerson: e.target.value }))}
                    placeholder="Enter contact person name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactEmail">Contact Email *</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={profileData.contactEmail}
                    onChange={(e) => setProfileData(prev => ({ ...prev, contactEmail: e.target.value }))}
                    placeholder="Enter contact email"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactPhone">Contact Phone</Label>
                  <Input
                    id="contactPhone"
                    value={profileData.contactPhone}
                    onChange={(e) => setProfileData(prev => ({ ...prev, contactPhone: e.target.value }))}
                    placeholder="Enter contact phone"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={profileData.website}
                    onChange={(e) => setProfileData(prev => ({ ...prev, website: e.target.value }))}
                    placeholder="https://www.company.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={profileData.address}
                  onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Enter company address"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Company Description</Label>
                <Textarea
                  id="description"
                  value={profileData.description}
                  onChange={(e) => setProfileData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your company, values, and culture..."
                  rows={4}
                />
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button onClick={handleSaveProfile}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={() => setIsEditingProfile(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-700">Company Name</h3>
                    <p className="text-lg">{company?.name || 'Not specified'}</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Industry</h3>
                    <Badge variant="outline">{company?.industry || 'Not specified'}</Badge>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Contact Person</h3>
                    <p>{company?.contactPerson || 'Not specified'}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-700">Contact Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span>{company?.contactEmail || 'Not specified'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{company?.contactPhone || 'Not specified'}</span>
                      </div>
                      {company?.website && (
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4 text-gray-400" />
                          <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            {company.website}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {company?.address && (
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">Address</h3>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-gray-400 mt-1" />
                    <p className="text-sm">{company.address}</p>
                  </div>
                </div>
              )}

              {company?.description && (
                <div>
                  <h3 className="font-medium text-gray-700 mb-2">Description</h3>
                  <p className="text-sm leading-relaxed">{company.description}</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const renderApplicationsContent = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">Applications</h1>
        <p className="text-gray-600 mt-1">Manage student applications for your drives</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Student Applications ({applicantStudents.length})
          </CardTitle>
          <CardDescription>
            Students who have applied for your company drives
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MultiSelectTable
            data={applicantStudents}
            columns={applicationColumns}
            bulkActions={[
              {
                label: 'Shortlist',
                icon: CheckCircle,
                action: (students) => {
                  alert(`Shortlisted ${students.length} students`);
                },
                variant: 'default'
              },
              {
                label: 'Reject',
                icon: XCircle,
                action: (students) => {
                  alert(`Rejected ${students.length} applications`);
                },
                variant: 'destructive'
              }
            ]}
            searchFields={['name', 'email']}
            getItemId={(student) => student.id}
            searchPlaceholder="Search applications..."
            pageSize={10}
          />
        </CardContent>
      </Card>
    </div>
  );

  switch (activeTab) {
    case 'profile':
      return renderProfileContent();
    case 'drives':
      return (
        <div className="space-y-6">
          <h1 className="text-3xl">My Drives</h1>
          <p className="text-gray-600">Manage your recruitment drives coming soon...</p>
        </div>
      );
    case 'applications':
      return renderApplicationsContent();
    case 'reports':
      return (
        <div className="space-y-6">
          <h1 className="text-3xl">Reports</h1>
          <p className="text-gray-600">Recruitment reports and analytics coming soon...</p>
        </div>
      );
    case 'notifications':
      return (
        <div className="space-y-6">
          <h1 className="text-3xl">Notifications</h1>
          <p className="text-gray-600">Company notifications coming soon...</p>
        </div>
      );
    case 'settings':
      return (
        <div className="space-y-6">
          <h1 className="text-3xl">Settings</h1>
          <p className="text-gray-600">Company settings coming soon...</p>
        </div>
      );
    default:
      return renderDashboardContent();
  }
}