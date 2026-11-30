import { useState } from "react";
import { FileText } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DocumentUpload } from "@/components/DocumentUpload";
import { QuestionInput } from "@/components/QuestionInput";
import { AnswerDisplay } from "@/components/AnswerDisplay";
import { ConversationHistory } from "@/components/ConversationHistory";
import { toast } from "sonner";
import axios from "axios";
import { apiUrl } from "@/api";

interface Answer {
  question: string;
  answer: string;
  timestamp: Date;
}

const Index = () => {
  const [documentIds, setDocumentIds] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleUploadSuccess = (documentId: string) => {
    setDocumentIds((ids) => [...ids, documentId]);
  };

  const handleDocumentRemove = (documentId: string) => {
    setDocumentIds((ids) => ids.filter((id) => id !== documentId));
  };

  const handleQuestionSubmit = async (question: string) => {
    const params = new URLSearchParams({ q: question });
    documentIds.forEach((id) => params.append("document_id", id));
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${apiUrl}/ask/`, { params }
      );

      const newAnswer: Answer = {
        question: response.data.query,
        answer: response.data.answer,
        timestamp: new Date(),
      };

      setAnswers((prev) => [newAnswer, ...prev]);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.code === "ERR_NETWORK") {
          toast.error("Could not reach the document server. Check that the backend is running.");
        } else {
          toast.error("Failed to get answer. Please try again.");
        }
      } else {
        toast.error("An unexpected error occurred");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setAnswers([]);
    toast.success("History cleared");
  };

  return (
    <div className="workspace min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="workspace-width flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="document-mark" aria-hidden="true"><FileText /></span>
            <span className="text-lg font-semibold">DocuAI</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="workspace-width pb-8">
        <section className="pb-6 pt-8 md:pt-12" aria-labelledby="workspace-title">
          <h1 id="workspace-title" className="workspace-title">Ask about your PDFs</h1>
          <p className="mt-2 text-muted-foreground">
            Upload one or more PDFs and ask questions about their contents.
          </p>
        </section>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-4">
            <DocumentUpload
              onUploadSuccess={handleUploadSuccess}
              onDocumentRemove={handleDocumentRemove}
            />
            <QuestionInput
              onSubmit={handleQuestionSubmit}
              isLoading={isLoading}
              hasDocuments={documentIds.length > 0}
            />
            <AnswerDisplay answers={answers} />
          </div>

          <aside aria-label="Conversation history" className="min-w-0 lg:sticky lg:top-6">
            <ConversationHistory answers={answers} onClearHistory={handleClearHistory} />
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Index;
