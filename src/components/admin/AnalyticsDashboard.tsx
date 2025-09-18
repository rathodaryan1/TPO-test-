import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  Download, 
  TrendingUp, 
  Users, 
  Building2, 
  Award,
  Calendar
} from 'lucide-react';
import { Student, Company, Application, OfferLetter } from '../../App';

interface AnalyticsDashboardProps {
  students: Student[];
  companies: Company[];
  applications: Application[];
  offers: OfferLetter[];
}

export function AnalyticsDashboard({ students, companies, applications, offers }: AnalyticsDashboardProps) {
  const [dateRange, setDateRange] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // Process data for charts
  const branchData = students.reduce((acc, student) => {
    const branch = student.branch;
    if (!acc[branch]) {
      acc[branch] = { 
        name: branch, 
        enrolled: 0, 
        placed: 0 
      };
    }
    acc[branch].enrolled++;
    
    // Count placed students
    const studentOffers = offers.filter(offer => offer.studentId === student.id);
    if (studentOffers.length > 0) {
      acc[branch].placed++;
    }
    
    return acc;
  }, {} as Record<string, { name: string; enrolled: number; placed: number }>);

  const chartData = Object.values(branchData);

  // Company-wise selections
  const companySelections = companies.map(company => {
    const companyOffers = offers.filter(offer => offer.companyId === company.id);
    return {
      name: company.name.length > 15 ? company.name.substring(0, 15) + '...' : company.name,
      selections: companyOffers.length,
      package: company.package / 100000
    };
  }).filter(item => item.selections > 0);

  // Yearly trend data (mock data for demo)
  const yearlyTrend = [
    { year: '2020', placements: 45 },
    { year: '2021', placements: 52 },
    { year: '2022', placements: 68 },
    { year: '2023', placements: 73 },
    { year: '2024', placements: offers.length }
  ];

  // Package distribution
  const packageRanges = [
    { range: '0-5L', count: 0, color: '#8884d8' },
    { range: '5-10L', count: 0, color: '#82ca9d' },
    { range: '10-15L', count: 0, color: '#ffc658' },
    { range: '15L+', count: 0, color: '#ff7c7c' }
  ];

  offers.forEach(offer => {
    const company = companies.find(c => c.id === offer.companyId);
    if (company) {
      const packageLakhs = company.package / 100000;
      if (packageLakhs < 5) packageRanges[0].count++;
      else if (packageLakhs < 10) packageRanges[1].count++;
      else if (packageLakhs < 15) packageRanges[2].count++;
      else packageRanges[3].count++;
    }
  });

  const departments = [...new Set(students.map(s => s.branch))];

  const handleExport = (format: 'excel' | 'pdf') => {
    alert(`Exporting analytics data as ${format.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Analytics & Reports
          </CardTitle>
          <CardDescription>
            Comprehensive placement statistics and trends
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-48">
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Select date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="this-year">This Year</SelectItem>
                <SelectItem value="last-year">Last Year</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-48">
                <Users className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Select department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map(dept => (
                  <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="ml-auto flex gap-2">
              <Button variant="outline" onClick={() => handleExport('excel')}>
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
              <Button variant="outline" onClick={() => handleExport('pdf')}>
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Enrolled Students</p>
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
                    <p className="text-sm text-gray-600">Companies</p>
                    <p className="text-2xl font-bold">{companies.length}</p>
                  </div>
                  <Building2 className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Placements</p>
                    <p className="text-2xl font-bold">{offers.length}</p>
                  </div>
                  <Award className="h-8 w-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Placement Rate</p>
                    <p className="text-2xl font-bold">
                      {students.length > 0 ? ((offers.length / students.length) * 100).toFixed(1) : 0}%
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department-wise Placements */}
        <Card>
          <CardHeader>
            <CardTitle>Department-wise Placements</CardTitle>
            <CardDescription>
              Enrolled vs Placed students by department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="enrolled" fill="#8884d8" name="Enrolled" />
                <Bar dataKey="placed" fill="#82ca9d" name="Placed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Package Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Package Distribution</CardTitle>
            <CardDescription>
              Breakdown of salary packages offered
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={packageRanges}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ range, count }) => count > 0 ? `${range}: ${count}` : ''}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {packageRanges.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Yearly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Placement Trends</CardTitle>
            <CardDescription>
              Year-over-year placement performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={yearlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="placements" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Company-wise Selections */}
        <Card>
          <CardHeader>
            <CardTitle>Company-wise Selections</CardTitle>
            <CardDescription>
              Number of students selected by each company
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={companySelections} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  tick={{ fontSize: 12 }}
                  width={100}
                />
                <Tooltip />
                <Bar dataKey="selections" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}