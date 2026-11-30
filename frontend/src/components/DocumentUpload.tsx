import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, File, X, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import axios from "axios";
import { apiUrl } from "@/api";

interface UploadedFile {
  documentId?: string;
  name: string;
  size: number;
  timestamp: Date;
  status: "uploading" | "success" | "error";
}

interface DocumentUploadProps {
  onUploadSuccess: (documentId: string) => void;
  onDocumentRemove: (documentId: string) => void;
}

export const DocumentUpload = ({ onUploadSuccess, onDocumentRemove }: DocumentUploadProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    for (const file of acceptedFiles) {
      const newFile: UploadedFile = {
        name: file.name,
        size: file.size,
        timestamp: new Date(),
        status: "uploading",
      };
      
      setUploadedFiles(prev => [...prev, newFile]);

      try {
        const formData = new FormData();
        formData.append("file", file);

        const response = await axios.post(`${apiUrl}/upload/`, formData);

        const documentId = response.data.document_id;
        if (response.data.status !== "success" || typeof documentId !== "string") {
          throw new Error(response.data.message || "The PDF could not be indexed");
        }

        setUploadedFiles(prev =>
          prev.map(f =>
            f.name === file.name && f.timestamp === newFile.timestamp
              ? { ...f, status: "success", documentId }
              : f
          )
        );
        toast.success(`${file.name} uploaded successfully`);
        onUploadSuccess(documentId);
      } catch (error) {
        setUploadedFiles(prev =>
          prev.map(f =>
            f.name === file.name && f.timestamp === newFile.timestamp
              ? { ...f, status: "error" }
              : f
          )
        );
        const message = error instanceof Error && !axios.isAxiosError(error)
          ? error.message
          : axios.isAxiosError(error) && error.code === "ERR_NETWORK"
            ? "Could not reach the document server. Check that the backend is running."
            : `Failed to upload ${file.name}`;
        toast.error(message);
      }
    }
  }, [onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected: () => toast.error("Choose a PDF file"),
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: true,
  });

  const removeFile = (index: number) => {
    const documentId = uploadedFiles[index]?.documentId;
    if (documentId) onDocumentRemove(documentId);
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
    <Card className="workspace-panel space-y-4">
      <h2 className="panel-title">Upload documents</h2>
      <div
        {...getRootProps({ role: "button", "aria-label": "Choose PDF files" })}
        className={`upload-target ${isDragActive ? "upload-target-active" : ""}`}
      >
        <input {...getInputProps()} />
        <span className="upload-mark" aria-hidden="true"><Upload /></span>
        <span className="min-w-0">
          <span className="block font-medium">{isDragActive ? "Drop PDFs here" : "Choose PDF files"}</span>
          <span className="mt-1 block text-sm text-muted-foreground">Or drag and drop one or more PDFs here</span>
        </span>
      </div>

      {uploadedFiles.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-sm text-muted-foreground">
            Uploaded files ({uploadedFiles.length})
          </h3>
          <div className="space-y-2">
            {uploadedFiles.map((file, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border border-border"
              >
                <File className="h-4 w-4 text-muted-foreground flex-shrink-0" />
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
                    <Check className="h-4 w-4 text-success" />
                  )}
                  {file.status === "error" && (
                    <AlertCircle className="h-4 w-4 text-destructive" />
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    aria-label={`Remove ${file.name} from the upload list`}
                    disabled={file.status === "uploading"}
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
