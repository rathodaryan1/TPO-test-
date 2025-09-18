import React, { useState, useEffect } from 'react';
import { LoginPage } from './components/auth/LoginPage';
import { RegisterPage } from './components/auth/RegisterPage';
import { StudentDashboard } from './components/student/StudentDashboard';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { FacultyDashboard } from './components/faculty/FacultyDashboard';
import { CompanyDashboard } from './components/company/CompanyDashboard';
import { StudentLayout } from './components/layout/StudentLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { FacultyLayout } from './components/layout/FacultyLayout';
import { CompanyLayout } from './components/layout/CompanyLayout';

export interface User {
  id: string;
  email: string;
  role: 'student' | 'admin' | 'faculty' | 'company';
  name: string;
  profileComplete?: number;
  isApproved?: boolean;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  dob: string;
  contact: string;
  address: string;
  branch: string;
  percentage: number;
  semesterMarks: SemesterMark[];
  skills: string[];
  certifications: string[];
  training: string;
  resumeUrl?: string;
  profilePicUrl?: string;
  profileComplete: number;
  isApproved: boolean;
  mentorId?: string;
  createdAt: string;
}

export interface SemesterMark {
  semester: number;
  cgpa: number;
  percentage: number;
  subjects: SubjectMark[];
}

export interface SubjectMark {
  name: string;
  marks: number;
  maxMarks: number;
  credits: number;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  contact: string;
  assignedStudents: string[];
  isApproved: boolean;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  website?: string;
  description: string;
  eligibility: {
    branches: string[];
    minPercentage: number;
    passingYear?: number;
  };
  package: number;
  driveDate: string;
  processDetails: string;
  brochureUrl?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  isApproved: boolean;
  createdAt: string;
}

export interface Application {
  id: string;
  studentId: string;
  companyId: string;
  status: 'applied' | 'shortlisted' | 'selected' | 'rejected';
  appliedAt: string;
}

export interface OfferLetter {
  id: string;
  studentId: string;
  companyId: string;
  fileUrl: string;
  uploadedAt: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<'login' | 'register' | 'student' | 'admin' | 'faculty' | 'company'>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [studentActiveTab, setStudentActiveTab] = useState('dashboard');
  const [adminActiveTab, setAdminActiveTab] = useState('dashboard');
  const [facultyActiveTab, setFacultyActiveTab] = useState('dashboard');
  const [companyActiveTab, setCompanyActiveTab] = useState('dashboard');
  const [students, setStudents] = useState<Student[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [offers, setOffers] = useState<OfferLetter[]>([]);

  // Initialize with mock data
  useEffect(() => {
    // Mock students data
    const mockStudents: Student[] = [
      {
        id: '1',
        name: 'Rahul Sharma',
        email: 'rahul@student.edu',
        dob: '2001-05-15',
        contact: '+91 9876543210',
        address: 'Mumbai, Maharashtra',
        branch: 'Computer Science',
        percentage: 85.5,
        semesterMarks: [
          {
            semester: 1,
            cgpa: 8.5,
            percentage: 85.5,
            subjects: [
              {
                name: 'Mathematics',
                marks: 90,
                maxMarks: 100,
                credits: 4
              },
              {
                name: 'Physics',
                marks: 85,
                maxMarks: 100,
                credits: 3
              }
            ]
          }
        ],
        skills: ['React', 'Node.js', 'Python'],
        certifications: ['AWS Cloud Practitioner'],
        training: 'Full Stack Development at TechCorp',
        profileComplete: 95,
        isApproved: true,
        mentorId: 'faculty1',
        createdAt: '2024-01-15'
      },
      {
        id: '2',
        name: 'Priya Patel',
        email: 'priya@student.edu',
        dob: '2001-08-22',
        contact: '+91 9876543211',
        address: 'Pune, Maharashtra',
        branch: 'Information Technology',
        percentage: 88.2,
        semesterMarks: [
          {
            semester: 1,
            cgpa: 8.8,
            percentage: 88.2,
            subjects: [
              {
                name: 'Mathematics',
                marks: 95,
                maxMarks: 100,
                credits: 4
              },
              {
                name: 'Physics',
                marks: 88,
                maxMarks: 100,
                credits: 3
              }
            ]
          }
        ],
        skills: ['Java', 'Spring Boot', 'MySQL'],
        certifications: ['Oracle Java Certified'],
        training: 'Backend Development Internship',
        profileComplete: 90,
        isApproved: false,
        mentorId: 'faculty1',
        createdAt: '2024-01-16'
      }
    ];

    // Mock companies data
    const mockCompanies: Company[] = [
      {
        id: '1',
        name: 'TechCorp Solutions',
        industry: 'Software Development',
        contactPerson: 'John Smith',
        contactEmail: 'john@techcorp.com',
        contactPhone: '123-456-7890',
        address: '123 TechCorp Street, TechCity',
        description: 'A leading software development company',
        eligibility: {
          branches: ['Computer Science', 'Information Technology'],
          minPercentage: 75
        },
        package: 800000,
        driveDate: '2024-10-15',
        processDetails: 'Online Test → Technical Interview → HR Round',
        status: 'upcoming',
        isApproved: true,
        createdAt: '2024-01-10'
      },
      {
        id: '2',
        name: 'DataFlow Analytics',
        industry: 'Data Science',
        contactPerson: 'Sarah Johnson',
        contactEmail: 'sarah@dataflow.com',
        contactPhone: '098-765-4321',
        address: '456 DataFlow Road, DataCity',
        description: 'A company specializing in data analytics',
        eligibility: {
          branches: ['Computer Science', 'Electronics'],
          minPercentage: 80
        },
        package: 1200000,
        driveDate: '2024-10-20',
        processDetails: 'Coding Test → Technical Interview → Final Round',
        status: 'upcoming',
        isApproved: true,
        createdAt: '2024-01-12'
      }
    ];

    // Mock faculty data
    const mockFaculty: Faculty[] = [
      {
        id: 'faculty1',
        name: 'Dr. Amit Kumar',
        email: 'amit.kumar@college.edu',
        department: 'Computer Science',
        designation: 'Professor',
        contact: '+91 9876543220',
        assignedStudents: ['1', '2'],
        isApproved: true,
        createdAt: '2024-01-01'
      }
    ];

    // Mock applications
    const mockApplications: Application[] = [
      {
        id: '1',
        studentId: '1',
        companyId: '1',
        status: 'applied',
        appliedAt: '2024-09-15'
      }
    ];

    setStudents(mockStudents);
    setCompanies(mockCompanies);
    setFaculty(mockFaculty);
    setApplications(mockApplications);
  }, []);

  const handleLogin = (email: string, password: string) => {
    // Mock login logic
    if (email === 'admin@tpo.edu' && password === 'admin123') {
      setCurrentUser({
        id: 'admin1',
        email: email,
        role: 'admin',
        name: 'TPO Admin'
      });
      setCurrentView('admin');
    } else if (email === 'student@edu.in' && password === 'student123') {
      setCurrentUser({
        id: '1',
        email: email,
        role: 'student',
        name: 'Rahul Sharma',
        profileComplete: 95,
        isApproved: true
      });
      setCurrentView('student');
    } else if (email === 'faculty@college.edu' && password === 'faculty123') {
      setCurrentUser({
        id: 'faculty1',
        email: email,
        role: 'faculty',
        name: 'Dr. Amit Kumar',
        isApproved: true
      });
      setCurrentView('faculty');
    } else if (email === 'company@techcorp.com' && password === 'company123') {
      setCurrentUser({
        id: '1',
        email: email,
        role: 'company',
        name: 'TechCorp Solutions',
        isApproved: true
      });
      setCurrentView('company');
    } else {
      alert('Invalid credentials. Try:\n• admin@tpo.edu/admin123\n• student@edu.in/student123\n• faculty@college.edu/faculty123\n• company@techcorp.com/company123');
    }
  };

  const handleRegister = (formData: any) => {
    // Mock registration logic
    const newStudent: Student = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      dob: formData.dob,
      contact: formData.contact,
      address: formData.address,
      branch: formData.branch,
      percentage: parseFloat(formData.percentage),
      semesterMarks: [],
      skills: formData.skills ? formData.skills.split(',').map((s: string) => s.trim()) : [],
      certifications: formData.certifications ? formData.certifications.split(',').map((s: string) => s.trim()) : [],
      training: formData.training || '',
      profileComplete: 60,
      isApproved: false,
      createdAt: new Date().toISOString()
    };

    setStudents(prev => [...prev, newStudent]);
    alert('Registration successful! Please wait for admin approval.');
    setCurrentView('login');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  const updateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const addCompany = (company: Company) => {
    setCompanies(prev => [...prev, company]);
  };

  const updateCompany = (updatedCompany: Company) => {
    setCompanies(prev => prev.map(c => c.id === updatedCompany.id ? updatedCompany : c));
  };

  const addApplication = (application: Application) => {
    setApplications(prev => [...prev, application]);
  };

  const addOffer = (offer: OfferLetter) => {
    setOffers(prev => [...prev, offer]);
  };

  if (currentView === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onSwitchToRegister={() => setCurrentView('register')}
      />
    );
  }

  if (currentView === 'register') {
    return (
      <RegisterPage
        onRegister={handleRegister}
        onSwitchToLogin={() => setCurrentView('login')}
      />
    );
  }

  if (currentView === 'student' && currentUser) {
    return (
      <StudentLayout 
        user={currentUser} 
        onLogout={handleLogout}
        activeTab={studentActiveTab}
        onTabChange={setStudentActiveTab}
      >
        <StudentDashboard
          activeTab={studentActiveTab}
          user={currentUser}
          student={students.find(s => s.id === currentUser.id)}
          companies={companies}
          applications={applications.filter(a => a.studentId === currentUser.id)}
          offers={offers.filter(o => o.studentId === currentUser.id)}
          onUpdateStudent={updateStudent}
          onApply={addApplication}
        />
      </StudentLayout>
    );
  }

  if (currentView === 'admin' && currentUser) {
    return (
      <AdminLayout 
        user={currentUser} 
        onLogout={handleLogout}
        activeTab={adminActiveTab}
        onTabChange={setAdminActiveTab}
      >
        <AdminDashboard
          activeTab={adminActiveTab}
          students={students}
          companies={companies}
          applications={applications}
          offers={offers}
          onUpdateStudent={updateStudent}
          onAddCompany={addCompany}
          onUpdateCompany={updateCompany}
          onAddOffer={addOffer}
        />
      </AdminLayout>
    );
  }

  if (currentView === 'faculty' && currentUser) {
    return (
      <FacultyLayout 
        user={currentUser} 
        onLogout={handleLogout}
        activeTab={facultyActiveTab}
        onTabChange={setFacultyActiveTab}
      >
        <FacultyDashboard
          activeTab={facultyActiveTab}
          user={currentUser}
          faculty={faculty.find(f => f.id === currentUser.id)}
          students={students}
          onUpdateStudent={updateStudent}
        />
      </FacultyLayout>
    );
  }

  if (currentView === 'company' && currentUser) {
    return (
      <CompanyLayout 
        user={currentUser} 
        onLogout={handleLogout}
        activeTab={companyActiveTab}
        onTabChange={setCompanyActiveTab}
      >
        <CompanyDashboard
          activeTab={companyActiveTab}
          user={currentUser}
          company={companies.find(c => c.id === currentUser.id)}
          students={students}
          applications={applications}
          onUpdateCompany={updateCompany}
        />
      </CompanyLayout>
    );
  }

  return null;
}