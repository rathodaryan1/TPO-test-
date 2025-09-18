import React, { useState } from 'react';
import { Button } from './button';
import { Badge } from './badge';
import { Progress } from './progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './dialog';
import { Checkbox } from './checkbox';
import { Label } from './label';
import { 
  Download, 
  FileArchive, 
  FileText, 
  Image, 
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react';

export interface ExportItem {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'json' | 'csv';
  size?: number;
  url?: string;
  content?: any;
}

interface ExportZipProps {
  items: ExportItem[];
  filename?: string;
  onExport?: (selectedItems: ExportItem[]) => Promise<void>;
  className?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const getFileIcon = (type: string) => {
  switch (type) {
    case 'pdf':
    case 'csv':
    case 'json':
      return FileText;
    case 'image':
      return Image;
    default:
      return FileText;
  }
};

export function ExportZip({
  items,
  filename = 'export.zip',
  onExport,
  className,
  disabled = false,
  children
}: ExportZipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set(items.map(item => item.id)));
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(new Set(items.map(item => item.id)));
    } else {
      setSelectedItems(new Set());
    }
  };

  const handleSelectItem = (itemId: string, checked: boolean) => {
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(itemId);
      } else {
        newSet.delete(itemId);
      }
      return newSet;
    });
  };

  const selectedItemsList = items.filter(item => selectedItems.has(item.id));
  const totalSize = selectedItemsList.reduce((sum, item) => sum + (item.size || 0), 0);

  const simulateExport = async () => {
    setIsExporting(true);
    setExportStatus('idle');
    setExportProgress(0);

    try {
      // Simulate export progress
      for (let i = 0; i <= 100; i += 10) {
        setExportProgress(i);
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      // Call custom export function if provided
      if (onExport) {
        await onExport(selectedItemsList);
      } else {
        // Default behavior: create and download a mock zip
        await createAndDownloadZip();
      }

      setExportStatus('success');
      setTimeout(() => {
        setIsOpen(false);
        setExportStatus('idle');
        setExportProgress(0);
      }, 2000);
    } catch (error) {
      console.error('Export failed:', error);
      setExportStatus('error');
    } finally {
      setIsExporting(false);
    }
  };

  const createAndDownloadZip = async () => {
    // This is a simplified mock implementation
    // In a real app, you would use a library like JSZip
    const zipContent = selectedItemsList.map(item => ({
      name: item.name,
      type: item.type,
      size: item.size,
      content: item.content || `Mock content for ${item.name}`
    }));

    const jsonBlob = new Blob([JSON.stringify(zipContent, null, 2)], {
      type: 'application/json'
    });

    const url = URL.createObjectURL(jsonBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.replace('.zip', '.json'); // Mock download as JSON
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isAllSelected = selectedItems.size === items.length;
  const isSomeSelected = selectedItems.size > 0 && selectedItems.size < items.length;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button disabled={disabled || items.length === 0} className={className}>
            <Download className="h-4 w-4 mr-2" />
            Export as ZIP
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileArchive className="h-5 w-5" />
            Export to ZIP Archive
          </DialogTitle>
          <DialogDescription>
            Select files to include in your ZIP download
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Export Summary</span>
              <Badge variant="outline">
                {selectedItems.size} of {items.length} files
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <span>Files selected: </span>
                <span className="font-medium">{selectedItems.size}</span>
              </div>
              <div>
                <span>Total size: </span>
                <span className="font-medium">{formatFileSize(totalSize)}</span>
              </div>
            </div>
          </div>

          {/* Export Progress */}
          {isExporting && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Creating ZIP archive...</span>
                <span>{exportProgress}%</span>
              </div>
              <Progress value={exportProgress} className="h-2" />
            </div>
          )}

          {/* Export Status */}
          {exportStatus === 'success' && (
            <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
              <CheckCircle className="h-5 w-5" />
              <span>ZIP file downloaded successfully!</span>
            </div>
          )}

          {exportStatus === 'error' && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
              <AlertCircle className="h-5 w-5" />
              <span>Export failed. Please try again.</span>
            </div>
          )}

          {/* File Selection */}
          {!isExporting && (
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {/* Select All */}
              <div className="flex items-center gap-2 pb-2 border-b">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isSomeSelected}
                  onCheckedChange={handleSelectAll}
                />
                <Label className="font-medium">
                  Select All ({items.length} files)
                </Label>
              </div>

              {/* File List */}
              <div className="space-y-2">
                {items.map((item) => {
                  const FileIcon = getFileIcon(item.type);
                  const isSelected = selectedItems.has(item.id);

                  return (
                    <div
                      key={item.id}
                      className={`
                        flex items-center gap-3 p-3 rounded-lg border transition-colors
                        ${isSelected ? 'bg-blue-50 border-blue-200' : 'bg-white border-gray-200'}
                      `}
                    >
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(checked) => handleSelectItem(item.id, checked as boolean)}
                      />
                      
                      <FileIcon className={`h-5 w-5 ${isSelected ? 'text-blue-600' : 'text-gray-400'}`} />
                      
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{item.name}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <Badge variant="outline" className="text-xs">
                            {item.type.toUpperCase()}
                          </Badge>
                          {item.size && (
                            <span>{formatFileSize(item.size)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {items.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <FileArchive className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No files available for export</p>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          {!isExporting && exportStatus === 'idle' && (
            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button 
                onClick={simulateExport}
                disabled={selectedItems.size === 0}
              >
                <Download className="h-4 w-4 mr-2" />
                Export ZIP ({selectedItems.size} files)
              </Button>
            </div>
          )}

          {isExporting && (
            <div className="flex justify-center py-4">
              <Button disabled>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Creating ZIP...
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Helper function to create export items from student data
export const createStudentExportItems = (student: any): ExportItem[] => {
  const items: ExportItem[] = [
    {
      id: 'profile',
      name: `${student.name}_Profile.json`,
      type: 'json',
      size: 2048,
      content: {
        name: student.name,
        email: student.email,
        branch: student.branch,
        percentage: student.percentage,
        skills: student.skills,
        certifications: student.certifications
      }
    }
  ];

  if (student.resumeUrl) {
    items.push({
      id: 'resume',
      name: `${student.name}_Resume.pdf`,
      type: 'pdf',
      size: 512000,
      url: student.resumeUrl
    });
  }

  if (student.profilePicUrl) {
    items.push({
      id: 'photo',
      name: `${student.name}_Photo.jpg`,
      type: 'image',
      size: 256000,
      url: student.profilePicUrl
    });
  }

  if (student.semesterMarks && student.semesterMarks.length > 0) {
    items.push({
      id: 'transcripts',
      name: `${student.name}_Academic_Transcripts.json`,
      type: 'json',
      size: 4096,
      content: student.semesterMarks
    });
  }

  return items;
};