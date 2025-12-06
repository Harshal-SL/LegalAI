import { useCallback, useState } from "react";
import { Upload, File, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
  error?: string;
}

const FileUpload = ({ onFileSelect, selectedFile, onClear, error }: FileUploadProps) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="w-full">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-xl p-8 md:p-12
          transition-all duration-300 ease-out
          ${isDragOver 
            ? 'border-primary bg-accent scale-[1.02]' 
            : selectedFile 
              ? 'border-primary/50 bg-accent/50' 
              : 'border-border hover:border-primary/50 hover:bg-accent/30'
          }
          ${error ? 'border-destructive bg-destructive/5' : ''}
        `}
      >
        {selectedFile ? (
          <div className="flex flex-col items-center gap-4 animate-fade-in">
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
              <File className="w-8 h-8 text-primary" />
            </div>
            <div className="text-center">
              <p className="font-medium text-foreground truncate max-w-[280px]">
                {selectedFile.name}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="text-muted-foreground hover:text-destructive"
            >
              <X className="w-4 h-4 mr-2" />
              Remove file
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className={`
              w-16 h-16 rounded-xl flex items-center justify-center
              transition-all duration-300
              ${isDragOver ? 'bg-primary text-primary-foreground scale-110' : 'bg-muted'}
            `}>
              <Upload className={`w-8 h-8 ${isDragOver ? '' : 'text-muted-foreground'}`} />
            </div>
            <div className="text-center">
              <p className="font-medium text-foreground">
                {isDragOver ? 'Drop your file here' : 'Drag & drop your document'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                or click to browse
              </p>
            </div>
            <input
              type="file"
              onChange={handleFileInput}
              accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <p className="text-xs text-muted-foreground">
              Supports PDF, DOC, DOCX, TXT, JPG, PNG
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 mt-3 text-destructive animate-fade-in">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
