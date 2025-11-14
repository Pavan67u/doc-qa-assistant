import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, X, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import axios from "axios";

interface UploadedFile {
  name: string;
  size: number;
  timestamp: Date;
  status: "uploading" | "success" | "error";
}

interface DocumentUploadProps {
  onUploadSuccess: () => void;
}

export const DocumentUpload = ({ onUploadSuccess }: DocumentUploadProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const pdfFiles = acceptedFiles.filter(file => file.type === "application/pdf");
    
    if (pdfFiles.length !== acceptedFiles.length) {
      toast.error("Only PDF files are allowed");
    }

    for (const file of pdfFiles) {
      const newFile: UploadedFile = {
        name: file.name,
        size: file.size,
        timestamp: new Date(),
        status: "uploading",
      };
      
      setUploadedFiles(prev => [...prev, newFile]);
      setIsUploading(true);

      try {
        const formData = new FormData();
        formData.append("file", file);

        await axios.post("http://localhost:8000/upload/", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        setUploadedFiles(prev =>
          prev.map(f =>
            f.name === file.name && f.timestamp === newFile.timestamp
              ? { ...f, status: "success" }
              : f
          )
        );
        toast.success(`${file.name} uploaded successfully`);
        onUploadSuccess();
      } catch (error) {
        setUploadedFiles(prev =>
          prev.map(f =>
            f.name === file.name && f.timestamp === newFile.timestamp
              ? { ...f, status: "error" }
              : f
          )
        );
        toast.error(`Failed to upload ${file.name}`);
      } finally {
        setIsUploading(false);
      }
    }
  }, [onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: true,
  });

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  return (
    <Card className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold gradient-text mb-2">Upload Documents</h2>
        <p className="text-muted-foreground">
          Upload PDF documents to ask questions about them
        </p>
      </div>

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all duration-300 ${
          isDragActive
            ? "border-primary bg-primary/5 scale-105"
            : "border-border hover:border-primary/50 hover:bg-muted/50"
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 rounded-full gradient-primary">
            <Upload className="h-8 w-8 text-white" />
          </div>
          {isDragActive ? (
            <p className="text-lg font-medium">Drop your PDF files here...</p>
          ) : (
            <>
              <p className="text-lg font-medium">
                Drag & drop PDF files here, or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports multiple file uploads
              </p>
            </>
          )}
        </div>
      </div>

      {uploadedFiles.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-sm text-muted-foreground">
            Uploaded Files ({uploadedFiles.length})
          </h3>
          <div className="space-y-2">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border"
              >
                <File className="h-5 w-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatFileSize(file.size)} •{" "}
                    {file.timestamp.toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {file.status === "uploading" && (
                    <div className="h-5 w-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  )}
                  {file.status === "success" && (
                    <Check className="h-5 w-5 text-success" />
                  )}
                  {file.status === "error" && (
                    <AlertCircle className="h-5 w-5 text-destructive" />
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => removeFile(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
