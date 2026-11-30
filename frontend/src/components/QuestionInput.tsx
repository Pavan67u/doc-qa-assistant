import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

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
    if (question.trim() && hasDocuments && !isLoading) {
      onSubmit(question.trim());
      setQuestion("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Card className="workspace-panel space-y-4">
      <h2 className="panel-title">Ask a question</h2>

      {hasDocuments && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">
            Suggested questions
          </p>
          <div className="flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map((sample) => (
              <button
                key={sample}
                type="button"
                className="question-suggestion"
                onClick={() => setQuestion(sample)}
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <Textarea
          aria-label="Question"
          placeholder={
            hasDocuments
              ? "Ask about your uploaded PDFs"
              : "Upload a PDF to enable questions"
          }
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={!hasDocuments || isLoading}
          className="min-h-24 resize-y"
        />
        <div className="flex justify-between items-center">
          <p className="text-xs text-muted-foreground">
            {question.length} characters
          </p>
          <Button
            onClick={handleSubmit}
            disabled={!question.trim() || !hasDocuments || isLoading}
          >
            {isLoading ? (
              <>
                <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Finding an answer
              </>
            ) : (
              <>
                <ArrowUp className="mr-2" />
                Ask question
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};
