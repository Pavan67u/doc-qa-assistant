import { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface QuestionInputProps {
  onSubmit: (question: string) => void;
  isLoading: boolean;
  hasDocuments: boolean;
}

const SAMPLE_QUESTIONS = [
  "What is the main topic of this document?",
  "Can you summarize the key points?",
  "What are the conclusions mentioned?",
  "Explain the methodology used",
];

export const QuestionInput = ({
  onSubmit,
  isLoading,
  hasDocuments,
}: QuestionInputProps) => {
  const [question, setQuestion] = useState("");

  const handleSubmit = () => {
    if (question.trim() && !isLoading) {
      onSubmit(question.trim());
      setQuestion("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Card className="p-6 space-y-4">
      <div>
        <h2 className="text-2xl font-bold gradient-text mb-2">Ask a Question</h2>
        <p className="text-muted-foreground">
          {hasDocuments
            ? "Ask anything about your uploaded documents"
            : "Upload a document first to start asking questions"}
        </p>
      </div>

      {hasDocuments && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            Suggested questions:
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map((sample, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => setQuestion(sample)}
              >
                <Sparkles className="h-3 w-3 mr-1" />
                {sample}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <Textarea
          placeholder={
            hasDocuments
              ? "Type your question here... (Press Enter to send, Shift+Enter for new line)"
              : "Please upload a document first"
          }
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={!hasDocuments || isLoading}
          className="min-h-[120px] resize-none"
        />
        <div className="flex justify-between items-center">
          <p className="text-xs text-muted-foreground">
            {question.length} characters
          </p>
          <Button
            onClick={handleSubmit}
            disabled={!question.trim() || !hasDocuments || isLoading}
            className="gradient-primary"
          >
            {isLoading ? (
              <>
                <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Processing...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Ask Question
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};
