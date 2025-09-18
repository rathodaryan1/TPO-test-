import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';
import { Button } from './button';
import { Input } from './input';
import { Label } from './label';
import { Badge } from './badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';
import { 
  Plus, 
  Edit, 
  Trash2, 
  GraduationCap, 
  Calculator,
  BookOpen,
  Award
} from 'lucide-react';
import { SemesterMark, SubjectMark } from '../../App';

interface SemesterMarksProps {
  semesterMarks: SemesterMark[];
  onSemesterMarksChange: (marks: SemesterMark[]) => void;
  maxSemesters?: number;
  className?: string;
}

interface SemesterFormData {
  semester: number;
  subjects: SubjectMark[];
}

export function SemesterMarks({
  semesterMarks,
  onSemesterMarksChange,
  maxSemesters = 8,
  className
}: SemesterMarksProps) {
  const [isAddingSemester, setIsAddingSemester] = useState(false);
  const [editingSemester, setEditingSemester] = useState<SemesterMark | null>(null);
  const [formData, setFormData] = useState<SemesterFormData>({
    semester: 1,
    subjects: []
  });

  const calculateCGPA = (subjects: SubjectMark[]): number => {
    if (subjects.length === 0) return 0;
    
    const totalCredits = subjects.reduce((sum, subject) => sum + subject.credits, 0);
    const weightedSum = subjects.reduce((sum, subject) => {
      const gradePoint = (subject.marks / subject.maxMarks) * 10; // Convert to 10-point scale
      return sum + (gradePoint * subject.credits);
    }, 0);
    
    return totalCredits > 0 ? parseFloat((weightedSum / totalCredits).toFixed(2)) : 0;
  };

  const calculatePercentage = (subjects: SubjectMark[]): number => {
    if (subjects.length === 0) return 0;
    
    const totalMarks = subjects.reduce((sum, subject) => sum + subject.marks, 0);
    const totalMaxMarks = subjects.reduce((sum, subject) => sum + subject.maxMarks, 0);
    
    return totalMaxMarks > 0 ? parseFloat(((totalMarks / totalMaxMarks) * 100).toFixed(2)) : 0;
  };

  const getOverallCGPA = (): number => {
    if (semesterMarks.length === 0) return 0;
    
    const totalCGPA = semesterMarks.reduce((sum, sem) => sum + sem.cgpa, 0);
    return parseFloat((totalCGPA / semesterMarks.length).toFixed(2));
  };

  const getOverallPercentage = (): number => {
    if (semesterMarks.length === 0) return 0;
    
    const totalPercentage = semesterMarks.reduce((sum, sem) => sum + sem.percentage, 0);
    return parseFloat((totalPercentage / semesterMarks.length).toFixed(2));
  };

  const addSubject = () => {
    setFormData(prev => ({
      ...prev,
      subjects: [
        ...prev.subjects,
        { name: '', marks: 0, maxMarks: 100, credits: 3 }
      ]
    }));
  };

  const updateSubject = (index: number, field: keyof SubjectMark, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.map((subject, i) => 
        i === index ? { ...subject, [field]: value } : subject
      )
    }));
  };

  const removeSubject = (index: number) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.filter((_, i) => i !== index)
    }));
  };

  const saveSemester = () => {
    if (formData.subjects.length === 0) {
      alert('Please add at least one subject');
      return;
    }

    const cgpa = calculateCGPA(formData.subjects);
    const percentage = calculatePercentage(formData.subjects);

    const newSemester: SemesterMark = {
      semester: formData.semester,
      cgpa,
      percentage,
      subjects: formData.subjects
    };

    if (editingSemester) {
      // Update existing semester
      const updatedMarks = semesterMarks.map(sem => 
        sem.semester === editingSemester.semester ? newSemester : sem
      );
      onSemesterMarksChange(updatedMarks);
      setEditingSemester(null);
    } else {
      // Add new semester
      const existingSemester = semesterMarks.find(sem => sem.semester === formData.semester);
      if (existingSemester) {
        alert('Semester already exists. Please edit the existing one.');
        return;
      }
      
      const updatedMarks = [...semesterMarks, newSemester]
        .sort((a, b) => a.semester - b.semester);
      onSemesterMarksChange(updatedMarks);
    }

    setIsAddingSemester(false);
    setFormData({ semester: 1, subjects: [] });
  };

  const deleteSemester = (semester: number) => {
    if (confirm('Are you sure you want to delete this semester?')) {
      const updatedMarks = semesterMarks.filter(sem => sem.semester !== semester);
      onSemesterMarksChange(updatedMarks);
    }
  };

  const startEdit = (semester: SemesterMark) => {
    setEditingSemester(semester);
    setFormData({
      semester: semester.semester,
      subjects: [...semester.subjects]
    });
    setIsAddingSemester(true);
  };

  const nextAvailableSemester = () => {
    const existingSemesters = semesterMarks.map(sem => sem.semester);
    for (let i = 1; i <= maxSemesters; i++) {
      if (!existingSemesters.includes(i)) {
        return i;
      }
    }
    return 1;
  };

  return (
    <div className={`space-y-6 ${className || ''}`}>
      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overall CGPA</p>
                <p className="text-2xl font-bold">{getOverallCGPA()}</p>
              </div>
              <GraduationCap className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overall Percentage</p>
                <p className="text-2xl font-bold">{getOverallPercentage()}%</p>
              </div>
              <Calculator className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Semesters Completed</p>
                <p className="text-2xl font-bold">{semesterMarks.length}/{maxSemesters}</p>
              </div>
              <Award className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Semester List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Semester-wise Academic Records
              </CardTitle>
              <CardDescription>
                Add and manage your semester marks and CGPA
              </CardDescription>
            </div>
            <Dialog open={isAddingSemester} onOpenChange={setIsAddingSemester}>
              <DialogTrigger asChild>
                <Button 
                  onClick={() => {
                    setFormData({ 
                      semester: nextAvailableSemester(), 
                      subjects: [] 
                    });
                    setEditingSemester(null);
                  }}
                  disabled={semesterMarks.length >= maxSemesters}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Semester
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingSemester ? 'Edit' : 'Add'} Semester {formData.semester}
                  </DialogTitle>
                  <DialogDescription>
                    Enter marks for all subjects in this semester
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                  {/* Semester Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="semester">Semester</Label>
                    <Input
                      id="semester"
                      type="number"
                      min="1"
                      max={maxSemesters}
                      value={formData.semester}
                      onChange={(e) => setFormData(prev => ({ 
                        ...prev, 
                        semester: parseInt(e.target.value) || 1 
                      }))}
                      disabled={!!editingSemester}
                    />
                  </div>

                  {/* Subjects Table */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Subjects</h4>
                      <Button variant="outline" size="sm" onClick={addSubject}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Subject
                      </Button>
                    </div>

                    {formData.subjects.length > 0 ? (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Subject Name</TableHead>
                              <TableHead>Marks Obtained</TableHead>
                              <TableHead>Max Marks</TableHead>
                              <TableHead>Credits</TableHead>
                              <TableHead>Percentage</TableHead>
                              <TableHead>Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {formData.subjects.map((subject, index) => (
                              <TableRow key={index}>
                                <TableCell>
                                  <Input
                                    value={subject.name}
                                    onChange={(e) => updateSubject(index, 'name', e.target.value)}
                                    placeholder="Subject name"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Input
                                    type="number"
                                    value={subject.marks}
                                    onChange={(e) => updateSubject(index, 'marks', parseFloat(e.target.value) || 0)}
                                    min="0"
                                    max={subject.maxMarks}
                                  />
                                </TableCell>
                                <TableCell>
                                  <Input
                                    type="number"
                                    value={subject.maxMarks}
                                    onChange={(e) => updateSubject(index, 'maxMarks', parseFloat(e.target.value) || 100)}
                                    min="1"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Input
                                    type="number"
                                    value={subject.credits}
                                    onChange={(e) => updateSubject(index, 'credits', parseFloat(e.target.value) || 1)}
                                    min="1"
                                    max="6"
                                  />
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline">
                                    {subject.maxMarks > 0 ? 
                                      ((subject.marks / subject.maxMarks) * 100).toFixed(1) : 0
                                    }%
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => removeSubject(index)}
                                  >
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No subjects added yet</p>
                        <p className="text-sm">Click "Add Subject" to get started</p>
                      </div>
                    )}

                    {formData.subjects.length > 0 && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Semester CGPA:</span>
                            <span className="ml-2 font-bold text-blue-700">
                              {calculateCGPA(formData.subjects)}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600">Semester Percentage:</span>
                            <span className="ml-2 font-bold text-blue-700">
                              {calculatePercentage(formData.subjects)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-2 pt-4 border-t">
                    <Button variant="outline" onClick={() => setIsAddingSemester(false)}>
                      Cancel
                    </Button>
                    <Button onClick={saveSemester}>
                      {editingSemester ? 'Update' : 'Save'} Semester
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {semesterMarks.length > 0 ? (
            <div className="space-y-4">
              {semesterMarks.map((semester) => (
                <Card key={semester.semester} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">Semester {semester.semester}</h4>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEdit(semester)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteSemester(semester.semester)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div>
                        <span className="text-sm text-gray-600">CGPA:</span>
                        <Badge variant="default" className="ml-2">
                          {semester.cgpa}
                        </Badge>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Percentage:</span>
                        <Badge variant="secondary" className="ml-2">
                          {semester.percentage}%
                        </Badge>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Subjects:</span>
                        <Badge variant="outline" className="ml-2">
                          {semester.subjects.length}
                        </Badge>
                      </div>
                    </div>

                    <div className="text-sm text-gray-600">
                      <strong>Subjects:</strong> {semester.subjects.map(s => s.name).join(', ')}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <GraduationCap className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <h3 className="font-medium mb-2">No semester records yet</h3>
              <p className="text-sm">Add your first semester to track your academic progress</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}