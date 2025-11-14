import { useState } from "react";
import { FileText, Sparkles } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { DocumentUpload } from "@/components/DocumentUpload";
import { QuestionInput } from "@/components/QuestionInput";
import { AnswerDisplay } from "@/components/AnswerDisplay";
import { ConversationHistory } from "@/components/ConversationHistory";
import { toast } from "sonner";
import axios from "axios";

interface Answer {
  question: string;
  answer: string;
  timestamp: Date;
}

const Index = () => {
  const [hasDocuments, setHasDocuments] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleUploadSuccess = () => {
    setHasDocuments(true);
  };

  const handleQuestionSubmit = async (question: string) => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8000/ask/?q=${encodeURIComponent(question)}`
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
          toast.error("Cannot connect to backend. Please ensure the server is running on http://localhost:8000");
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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/80 backdrop-blur-lg z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg gradient-primary">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">DocuAI</h1>
              <p className="text-xs text-muted-foreground">
                AI-Powered Document Q&A
              </p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 text-center border-b">
        <div className="container mx-auto max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-2">
            <Sparkles className="h-4 w-4" />
            Powered by AI
          </div>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Ask Questions About Your Documents
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload PDF documents and get instant AI-powered answers to your
            questions. Perfect for research, studying, and document analysis.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[1fr,300px] gap-6">
          {/* Left Column - Main Content */}
          <div className="space-y-6">
            <DocumentUpload onUploadSuccess={handleUploadSuccess} />
            <QuestionInput
              onSubmit={handleQuestionSubmit}
              isLoading={isLoading}
              hasDocuments={hasDocuments}
            />
            <AnswerDisplay answers={answers} />
          </div>

          {/* Right Column - History Sidebar */}
          <aside className="lg:sticky lg:top-24 h-fit">
            <ConversationHistory
              answers={answers}
              onClearHistory={handleClearHistory}
            />
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Built with ❤️ using React, FastAPI, and AI • Backend: localhost:8000
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
