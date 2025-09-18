import React, { useState, useCallback } from 'react';
import { Button } from './button';
import { Badge } from './badge';
import { Progress } from './progress';
import { 
  Upload, 
  File, 
  FileText, 
  Image, 
  Video, 
  Music, 
  Archive,
  X,
  Download,
  Eye,
  AlertCircle
} from 'lucide-react';

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url?: string;
  uploadProgress?: number;
  error?: string;
}

interface FileUploadProps {
  files: UploadedFile[];
  onFilesChange: (files: UploadedFile[]) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number; // in bytes
  className?: string;
  disabled?: boolean;
  showPreview?: boolean;
  compact?: boolean;
}

const getFileIcon = (type: string) => {
  if (type.startsWith('image/')) return Image;
  if (type.startsWith('video/')) return Video;
  if (type.startsWith('audio/')) return Music;
  if (type.includes('pdf')) return FileText;
  if (type.includes('zip') || type.includes('rar')) return Archive;
  return File;
};

const formatFileSize = (bytes: number) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export function FileUpload({
  files,
  onFilesChange,
  accept,
  multiple = false,
  maxFiles,
  maxSize = 10 * 1024 * 1024, // 10MB default
  className,
  disabled = false,
  showPreview = true,
  compact = false
}: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);

  const validateFile = (file: File): string | null => {
    if (maxSize && file.size > maxSize) {
      return `File size must be less than ${formatFileSize(maxSize)}`;
    }
    
    if (accept) {
      const acceptedTypes = accept.split(',').map(type => type.trim());
      const isValidType = acceptedTypes.some(acceptedType => {
        if (acceptedType.startsWith('.')) {
          return file.name.toLowerCase().endsWith(acceptedType.toLowerCase());
        }
        return file.type.match(acceptedType.replace('*', '.*'));
      });
      
      if (!isValidType) {
        return `File type not accepted. Accepted types: ${accept}`;
      }
    }
    
    return null;
  };

  const handleFiles = useCallback((newFiles: FileList) => {
    const fileArray = Array.from(newFiles);
    
    if (maxFiles && files.length + fileArray.length > maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }

    const processedFiles: UploadedFile[] = fileArray.map(file => {
      const error = validateFile(file);
      return {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        url: error ? undefined : URL.createObjectURL(file),
        uploadProgress: error ? undefined : 0,
        error
      };
    });

    onFilesChange([...files, ...processedFiles]);

    // Simulate upload progress for files without errors
    processedFiles.forEach((file, index) => {
      if (!file.error) {
        simulateUpload(file.id);
      }
    });
  }, [files, maxFiles, onFilesChange]);

  const simulateUpload = (fileId: string) => {
    const interval = setInterval(() => {
      onFilesChange(prevFiles =>
        prevFiles.map(file => {
          if (file.id === fileId && file.uploadProgress !== undefined) {
            const newProgress = file.uploadProgress + Math.random() * 30;
            if (newProgress >= 100) {
              clearInterval(interval);
              return { ...file, uploadProgress: 100 };
            }
            return { ...file, uploadProgress: newProgress };
          }
          return file;
        })
      );
    }, 200);
  };

  const removeFile = (fileId: string) => {
    const fileToRemove = files.find(f => f.id === fileId);
    if (fileToRemove?.url) {
      URL.revokeObjectURL(fileToRemove.url);
    }
    onFilesChange(files.filter(f => f.id !== fileId));
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setDragActive(true);
    }
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  if (compact) {
    return (
      <div className={`space-y-2 ${className || ''}`}>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled || (maxFiles ? files.length >= maxFiles : false)}
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          {maxFiles && (
            <span className="text-sm text-muted-foreground">
              {files.length}/{maxFiles} files
            </span>
          )}
        </div>
        
        <input
          id="file-upload"
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          className="hidden"
        />

        {files.length > 0 && (
          <div className="space-y-1">
            {files.map((file) => (
              <div key={file.id} className="flex items-center gap-2 p-2 bg-muted rounded text-sm">
                <File className="h-4 w-4 flex-shrink-0" />
                <span className="flex-1 truncate">{file.name}</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0"
                  onClick={() => removeFile(file.id)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className || ''}`}>
      {/* Drop Zone */}
      <div
        className={`
          relative border-2 border-dashed rounded-lg p-6 text-center transition-colors
          ${dragActive 
            ? 'border-primary bg-primary/10' 
            : 'border-gray-300 hover:border-gray-400'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !disabled && document.getElementById('file-upload')?.click()}
      >
        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
        <p className="text-sm text-gray-600 mb-1">
          {dragActive ? 'Drop files here' : 'Click to upload or drag and drop'}
        </p>
        <p className="text-xs text-gray-500">
          {accept ? `Accepted formats: ${accept}` : 'Any file type'}
          {maxSize && ` • Max size: ${formatFileSize(maxSize)}`}
          {maxFiles && ` • Max ${maxFiles} files`}
        </p>
        
        <input
          id="file-upload"
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          className="hidden"
          disabled={disabled}
        />
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Uploaded Files</h4>
          <div className="space-y-2">
            {files.map((file) => {
              const FileIcon = getFileIcon(file.type);
              const isUploading = file.uploadProgress !== undefined && file.uploadProgress < 100;
              const hasError = !!file.error;

              return (
                <div
                  key={file.id}
                  className={`
                    flex items-center gap-3 p-3 rounded-lg border
                    ${hasError ? 'border-destructive/50 bg-destructive/10' : 'border-gray-200 bg-gray-50'}
                  `}
                >
                  <FileIcon className={`h-5 w-5 flex-shrink-0 ${hasError ? 'text-destructive' : 'text-gray-500'}`} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate">{file.name}</p>
                      <div className="flex items-center gap-2 ml-2">
                        <span className="text-xs text-gray-500">{formatFileSize(file.size)}</span>
                        
                        {showPreview && file.url && !hasError && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                            onClick={() => window.open(file.url, '_blank')}
                          >
                            <Eye className="h-3 w-3" />
                          </Button>
                        )}
                        
                        {file.url && !hasError && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0"
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                        )}
                        
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => removeFile(file.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    {hasError && (
                      <div className="flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3 w-3 text-destructive" />
                        <span className="text-xs text-destructive">{file.error}</span>
                      </div>
                    )}
                    
                    {isUploading && (
                      <div className="mt-2">
                        <Progress value={file.uploadProgress} className="h-1" />
                        <span className="text-xs text-gray-500 mt-1">
                          Uploading... {Math.round(file.uploadProgress || 0)}%
                        </span>
                      </div>
                    )}
                    
                    {file.uploadProgress === 100 && (
                      <div className="flex items-center gap-1 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          Uploaded
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}