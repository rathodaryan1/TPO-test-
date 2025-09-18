import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { TagInput } from '../ui/tag-input';
import { FileUpload, UploadedFile } from '../ui/file-upload';
import { ProfileProgress, ProfileStage, defaultProfileStages } from '../ui/profile-progress';
import { SemesterMarks } from '../ui/semester-marks';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  GraduationCap,
  Save,
  Upload,
  Edit
} from 'lucide-react';
import { Student } from '../../App';

interface StudentProfileProps {
  student?: Student;
  onUpdateStudent: (student: Student) => void;
}

export function StudentProfile({ student, onUpdateStudent }: StudentProfileProps) {
  const [activeStage, setActiveStage] = useState('personal');
  const [approvalStatus] = useState<'not_submitted' | 'pending' | 'approved' | 'rejected'>(
    student?.isApproved ? 'approved' : 'not_submitted'
  );
  
  // Form state
  const [formData, setFormData] = useState({
    name: student?.name || '',
    email: student?.email || '',
    dob: student?.dob || '',
    contact: student?.contact || '',
    address: student?.address || '',
    branch: student?.branch || '',
    percentage: student?.percentage?.toString() || '',
    skills: student?.skills || [],
    certifications: student?.certifications || [],
    training: student?.training || '',
    semesterMarks: [] as { semester: number; cgpa: number; percentage: number }[]
  });

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [profilePic, setProfilePic] = useState<UploadedFile[]>([]);

  // Calculate stages progress
  const [stages, setStages] = useState<ProfileStage[]>(() => {
    return defaultProfileStages.map(stage => {
      let completedFields = 0;
      const totalRequiredFields = stage.fields.filter(f => f.required).length;

      // Check completion based on current data
      stage.fields.forEach(field => {
        switch (field.name) {
          case 'Full Name':
            if (formData.name) {
              field.completed = true;
              completedFields++;
            }
            break;
          case 'Email Address':
            if (formData.email) {
              field.completed = true;
              completedFields++;
            }
            break;
          case 'Date of Birth':
            if (formData.dob) {
              field.completed = true;
              completedFields++;
            }
            break;
          case 'Contact Number':
            if (formData.contact) {
              field.completed = true;
              completedFields++;
            }
            break;
          case 'Address':
            if (formData.address) {
              field.completed = true;
              completedFields++;
            }
            break;
          case 'Branch/Department':
            if (formData.branch) {
              field.completed = true;
              completedFields++;
            }
            break;
          case 'Current Percentage/CGPA':
            if (formData.percentage) {
              field.completed = true;
              completedFields++;
            }
            break;
          case 'Skills':
            if (formData.skills.length > 0) {
              field.completed = true;
              completedFields++;
            }
            break;
        }
      });

      return {
        ...stage,
        completed: completedFields === totalRequiredFields,
        current: stage.id === activeStage
      };
    });
  });

  const overallProgress = () => {
    const totalFields = stages.reduce((acc, stage) => acc + stage.fields.filter(f => f.required).length, 0);
    const completedFields = stages.reduce((acc, stage) => acc + stage.fields.filter(f => f.required && f.completed).length, 0);
    return totalFields > 0 ? (completedFields / totalFields) * 100 : 0;
  };

  const handleSave = () => {
    if (!student) return;

    const updatedStudent: Student = {
      ...student,
      name: formData.name,
      email: formData.email,
      dob: formData.dob,
      contact: formData.contact,
      address: formData.address,
      branch: formData.branch,
      percentage: parseFloat(formData.percentage) || 0,
      skills: formData.skills,
      certifications: formData.certifications,
      training: formData.training,
      profileComplete: Math.round(overallProgress())
    };

    onUpdateStudent(updatedStudent);
    alert('Profile updated successfully!');
  };

  const handleSubmitForApproval = () => {
    handleSave();
    alert('Profile submitted for approval! You will be notified once it is reviewed.');
  };

  const skillSuggestions = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'MongoDB', 'MySQL', 
    'HTML/CSS', 'TypeScript', 'Express.js', 'Git', 'Docker', 'AWS', 'Azure',
    'Machine Learning', 'Data Analysis', 'PHP', 'Laravel', 'Vue.js', 'Angular'
  ];

  const branches = [
    'Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 
    'Civil', 'Electrical', 'Chemical', 'Aerospace', 'Biotechnology'
  ];

  const renderStageContent = () => {
    switch (activeStage) {
      case 'personal':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={profilePic[0]?.url} />
                  <AvatarFallback>{formData.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Profile Picture</h3>
                <p className="text-sm text-gray-600 mb-2">Upload a professional photo</p>
                <FileUpload
                  files={profilePic}
                  onFilesChange={setProfilePic}
                  accept="image/*"
                  maxFiles={1}
                  maxSize={2 * 1024 * 1024}
                  compact
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Enter your email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth *</Label>
                <Input
                  id="dob"
                  type="date"
                  value={formData.dob}
                  onChange={(e) => setFormData(prev => ({ ...prev, dob: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number *</Label>
                <Input
                  id="contact"
                  value={formData.contact}
                  onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
                  placeholder="+91 9876543210"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Enter your complete address"
                rows={3}
              />
            </div>
          </div>
        );

      case 'academic':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="branch">Branch/Department *</Label>
                <Select value={formData.branch} onValueChange={(value) => setFormData(prev => ({ ...prev, branch: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your branch" />
                  </SelectTrigger>
                  <SelectContent>
                    {branches.map(branch => (
                      <SelectItem key={branch} value={branch}>{branch}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="percentage">Current Percentage/CGPA *</Label>
                <Input
                  id="percentage"
                  type="number"
                  step="0.01"
                  value={formData.percentage}
                  onChange={(e) => setFormData(prev => ({ ...prev, percentage: e.target.value }))}
                  placeholder="85.5"
                />
              </div>
            </div>

            {/* Semester-wise Marks */}
            <div className="space-y-2">
              <Label>Semester-wise Academic Record</Label>
              <SemesterMarks
                semesterMarks={student?.semesterMarks || []}
                onSemesterMarksChange={(marks) => {
                  if (student) {
                    const updatedStudent = { ...student, semesterMarks: marks };
                    onUpdateStudent(updatedStudent);
                  }
                }}
                maxSemesters={8}
              />
            </div>

            <div className="space-y-2">
              <Label>Technical Skills *</Label>
              <TagInput
                tags={formData.skills}
                onTagsChange={(tags) => setFormData(prev => ({ ...prev, skills: tags }))}
                placeholder="Type a skill and press Enter..."
                suggestions={skillSuggestions}
                maxTags={20}
              />
            </div>

            <div className="space-y-2">
              <Label>Certifications</Label>
              <TagInput
                tags={formData.certifications}
                onTagsChange={(tags) => setFormData(prev => ({ ...prev, certifications: tags }))}
                placeholder="Type certification name and press Enter..."
                maxTags={10}
              />
              <p className="text-xs text-gray-500">
                Add certificates like "AWS Cloud Practitioner", "Google Analytics", etc.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="training">Training & Experience</Label>
              <Textarea
                id="training"
                value={formData.training}
                onChange={(e) => setFormData(prev => ({ ...prev, training: e.target.value }))}
                placeholder="Describe your internships, training programs, or work experience..."
                rows={4}
              />
            </div>
          </div>
        );

      case 'documents':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Resume (PDF) *</Label>
                <FileUpload
                  files={files.filter(f => f.type.includes('pdf'))}
                  onFilesChange={(newFiles) => setFiles(prev => [...prev.filter(f => !f.type.includes('pdf')), ...newFiles])}
                  accept=".pdf"
                  maxFiles={1}
                  maxSize={5 * 1024 * 1024}
                />
                <p className="text-xs text-gray-500">
                  Upload your latest resume in PDF format (max 5MB)
                </p>
              </div>

              <div className="space-y-2">
                <Label>Academic Certificates *</Label>
                <FileUpload
                  files={files.filter(f => f.name.includes('certificate') || f.name.includes('marksheet'))}
                  onFilesChange={(newFiles) => setFiles(prev => [...prev.filter(f => !(f.name.includes('certificate') || f.name.includes('marksheet'))), ...newFiles])}
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  maxFiles={5}
                  maxSize={10 * 1024 * 1024}
                />
                <p className="text-xs text-gray-500">
                  Upload marksheets, degree certificates, etc.
                </p>
              </div>

              <div className="space-y-2">
                <Label>Additional Documents</Label>
                <FileUpload
                  files={files.filter(f => !f.type.includes('pdf') && !f.name.includes('certificate'))}
                  onFilesChange={(newFiles) => setFiles(prev => [...prev.filter(f => f.type.includes('pdf') || f.name.includes('certificate')), ...newFiles])}
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  maxFiles={10}
                  maxSize={10 * 1024 * 1024}
                />
                <p className="text-xs text-gray-500">
                  Upload any additional certificates, awards, or documents
                </p>
              </div>
            </div>
          </div>
        );

      case 'review':
        return (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Profile Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Name:</span>
                  <span className="ml-2 font-medium">{formData.name}</span>
                </div>
                <div>
                  <span className="text-gray-600">Email:</span>
                  <span className="ml-2 font-medium">{formData.email}</span>
                </div>
                <div>
                  <span className="text-gray-600">Branch:</span>
                  <span className="ml-2 font-medium">{formData.branch}</span>
                </div>
                <div>
                  <span className="text-gray-600">Percentage:</span>
                  <span className="ml-2 font-medium">{formData.percentage}%</span>
                </div>
                <div className="md:col-span-2">
                  <span className="text-gray-600">Skills:</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {formData.skills.map(skill => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="declaration" className="rounded" />
                <Label htmlFor="declaration" className="text-sm">
                  I declare that all the information provided above is true and accurate to the best of my knowledge.
                </Label>
              </div>
              
              <div className="flex items-center gap-2">
                <input type="checkbox" id="terms" className="rounded" />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the terms and conditions of the placement process.
                </Label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl">My Profile</h1>
        <p className="text-gray-600 mt-1">Complete your profile to apply for placements</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Progress Sidebar */}
        <div className="lg:col-span-1">
          <ProfileProgress
            stages={stages}
            overallProgress={overallProgress()}
            onStageClick={setActiveStage}
            onSubmitForApproval={handleSubmitForApproval}
            approvalStatus={approvalStatus}
          />
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {stages.find(s => s.id === activeStage)?.icon && 
                  React.createElement(stages.find(s => s.id === activeStage)!.icon, { className: "h-5 w-5" })
                }
                {stages.find(s => s.id === activeStage)?.title}
              </CardTitle>
              <CardDescription>
                {stages.find(s => s.id === activeStage)?.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderStageContent()}
              
              <div className="flex justify-between pt-6 mt-6 border-t">
                <Button
                  variant="outline"
                  onClick={() => {
                    const currentIndex = stages.findIndex(s => s.id === activeStage);
                    if (currentIndex > 0) {
                      setActiveStage(stages[currentIndex - 1].id);
                    }
                  }}
                  disabled={stages.findIndex(s => s.id === activeStage) === 0}
                >
                  Previous
                </Button>
                
                <div className="flex gap-2">
                  <Button variant="outline" onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Draft
                  </Button>
                  
                  <Button
                    onClick={() => {
                      const currentIndex = stages.findIndex(s => s.id === activeStage);
                      if (currentIndex < stages.length - 1) {
                        handleSave();
                        setActiveStage(stages[currentIndex + 1].id);
                      }
                    }}
                    disabled={stages.findIndex(s => s.id === activeStage) === stages.length - 1}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}