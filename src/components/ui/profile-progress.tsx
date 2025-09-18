import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';
import { Button } from './button';
import { Badge } from './badge';
import { Progress } from './progress';
import { 
  CheckCircle, 
  Circle, 
  User, 
  GraduationCap, 
  FileText, 
  Send,
  AlertCircle,
  Clock
} from 'lucide-react';

export interface ProfileStage {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  completed: boolean;
  current: boolean;
  fields: {
    name: string;
    completed: boolean;
    required: boolean;
  }[];
}

interface ProfileProgressProps {
  stages: ProfileStage[];
  overallProgress: number;
  onStageClick: (stageId: string) => void;
  onSubmitForApproval?: () => void;
  approvalStatus?: 'not_submitted' | 'pending' | 'approved' | 'rejected';
  className?: string;
}

const getApprovalStatusInfo = (status: string) => {
  switch (status) {
    case 'pending':
      return {
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        icon: Clock,
        text: 'Approval Pending'
      };
    case 'approved':
      return {
        color: 'bg-green-100 text-green-800 border-green-200',
        icon: CheckCircle,
        text: 'Profile Approved'
      };
    case 'rejected':
      return {
        color: 'bg-red-100 text-red-800 border-red-200',
        icon: AlertCircle,
        text: 'Changes Requested'
      };
    default:
      return {
        color: 'bg-gray-100 text-gray-800 border-gray-200',
        icon: Circle,
        text: 'Not Submitted'
      };
  }
};

export function ProfileProgress({
  stages,
  overallProgress,
  onStageClick,
  onSubmitForApproval,
  approvalStatus = 'not_submitted',
  className
}: ProfileProgressProps) {
  const completedStages = stages.filter(stage => stage.completed).length;
  const allStagesCompleted = completedStages === stages.length;
  const canSubmitForApproval = allStagesCompleted && approvalStatus === 'not_submitted';
  
  const statusInfo = getApprovalStatusInfo(approvalStatus);
  const StatusIcon = statusInfo.icon;

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              Profile Completion
              <Badge variant="outline">
                {completedStages}/{stages.length} stages
              </Badge>
            </CardTitle>
            <CardDescription>
              Complete all sections to submit your profile for approval
            </CardDescription>
          </div>
          
          <div className={`px-3 py-1 rounded-full border flex items-center gap-2 ${statusInfo.color}`}>
            <StatusIcon className="h-4 w-4" />
            <span className="text-sm font-medium">{statusInfo.text}</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Overall Progress</span>
            <span className="font-medium">{Math.round(overallProgress)}%</span>
          </div>
          <Progress value={overallProgress} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Stage List */}
        <div className="space-y-3">
          {stages.map((stage, index) => {
            const StageIcon = stage.icon;
            const requiredFields = stage.fields.filter(field => field.required);
            const completedRequiredFields = requiredFields.filter(field => field.completed);
            const stageProgress = requiredFields.length > 0 
              ? (completedRequiredFields.length / requiredFields.length) * 100 
              : 100;

            return (
              <div
                key={stage.id}
                className={`
                  p-4 rounded-lg border-2 transition-all cursor-pointer
                  ${stage.current 
                    ? 'border-primary bg-primary/5' 
                    : stage.completed 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }
                `}
                onClick={() => onStageClick(stage.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full
                    ${stage.completed 
                      ? 'bg-green-100 text-green-600' 
                      : stage.current 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-gray-100 text-gray-400'
                    }
                  `}>
                    {stage.completed ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <StageIcon className="h-5 w-5" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium">{stage.title}</h4>
                      <Badge 
                        variant={stage.completed ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {Math.round(stageProgress)}%
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-2">{stage.description}</p>
                    
                    {/* Field Status */}
                    <div className="space-y-1">
                      {stage.fields.map((field, fieldIndex) => (
                        <div key={fieldIndex} className="flex items-center gap-2 text-xs">
                          {field.completed ? (
                            <CheckCircle className="h-3 w-3 text-green-500" />
                          ) : (
                            <Circle className="h-3 w-3 text-gray-400" />
                          )}
                          <span className={field.completed ? 'text-green-700' : 'text-gray-600'}>
                            {field.name}
                            {field.required && !field.completed && (
                              <span className="text-red-500 ml-1">*</span>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    {!stage.completed && stageProgress > 0 && (
                      <div className="mt-2">
                        <Progress value={stageProgress} className="h-1" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="pt-4 border-t">
          {approvalStatus === 'rejected' && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <span className="text-sm font-medium text-red-800">Changes Required</span>
              </div>
              <p className="text-sm text-red-700">
                Your profile needs updates before it can be approved. Please review the feedback and update the required sections.
              </p>
            </div>
          )}

          {canSubmitForApproval && onSubmitForApproval && (
            <Button onClick={onSubmitForApproval} className="w-full">
              <Send className="h-4 w-4 mr-2" />
              Submit for Approval
            </Button>
          )}

          {approvalStatus === 'pending' && (
            <div className="text-center p-4">
              <Clock className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                Your profile is being reviewed by the TPO team
              </p>
            </div>
          )}

          {approvalStatus === 'approved' && (
            <div className="text-center p-4">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                Your profile has been approved! You can now apply to job drives.
              </p>
            </div>
          )}

          {!allStagesCompleted && (
            <div className="text-center text-sm text-gray-600">
              Complete all stages to submit your profile for approval
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Predefined stages for student profile
export const defaultProfileStages: ProfileStage[] = [
  {
    id: 'personal',
    title: 'Personal Information',
    description: 'Basic details like name, contact, and address',
    icon: User,
    completed: false,
    current: true,
    fields: [
      { name: 'Full Name', completed: false, required: true },
      { name: 'Date of Birth', completed: false, required: true },
      { name: 'Contact Number', completed: false, required: true },
      { name: 'Email Address', completed: false, required: true },
      { name: 'Address', completed: false, required: true },
      { name: 'Profile Picture', completed: false, required: false }
    ]
  },
  {
    id: 'academic',
    title: 'Academic Information',
    description: 'Educational background and achievements',
    icon: GraduationCap,
    completed: false,
    current: false,
    fields: [
      { name: 'Branch/Department', completed: false, required: true },
      { name: 'Current Percentage/CGPA', completed: false, required: true },
      { name: 'Semester-wise Marks', completed: false, required: true },
      { name: 'Skills', completed: false, required: true },
      { name: 'Certifications', completed: false, required: false },
      { name: 'Training/Internships', completed: false, required: false }
    ]
  },
  {
    id: 'documents',
    title: 'Documents',
    description: 'Upload required certificates and resume',
    icon: FileText,
    completed: false,
    current: false,
    fields: [
      { name: 'Resume (PDF)', completed: false, required: true },
      { name: 'Academic Certificates', completed: false, required: true },
      { name: 'Additional Certificates', completed: false, required: false }
    ]
  },
  {
    id: 'review',
    title: 'Review & Submit',
    description: 'Review all information and submit for approval',
    icon: Send,
    completed: false,
    current: false,
    fields: [
      { name: 'Profile Review', completed: false, required: true },
      { name: 'Declaration', completed: false, required: true }
    ]
  }
];