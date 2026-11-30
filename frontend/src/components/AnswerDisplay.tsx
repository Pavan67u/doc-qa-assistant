import { Copy, ThumbsUp, ThumbsDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";

interface Answer {
  question: string;
  answer: string;
  timestamp: Date;
}

interface AnswerDisplayProps {
  answers: Answer[];
}

export const AnswerDisplay = ({ answers }: AnswerDisplayProps) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const handleFeedback = () => {
    toast.success("Thanks for your feedback");
  };

  if (answers.length === 0) {
    return (
      <Card className="workspace-panel">
        <h2 className="panel-title">Answers</h2>
        <p className="mt-2 text-sm text-muted-foreground">Your answers will appear here</p>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="panel-title">Answers</h2>
      <div className="space-y-4">
        {answers.map((answer, index) => (
          <Card key={index} className="workspace-panel space-y-4">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">
                    Question
                  </p>
                  <p className="mt-1 font-medium text-lg break-words">{answer.question}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {answer.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>

            <div className="answer-margin">
              <p className="mb-2 text-sm font-medium text-primary">Answer</p>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{answer.answer}</ReactMarkdown>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(answer.answer)}
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFeedback}
              >
                <ThumbsUp className="h-4 w-4 mr-2" />
                Helpful
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFeedback}
              >
                <ThumbsDown className="h-4 w-4 mr-2" />
                Not helpful
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
