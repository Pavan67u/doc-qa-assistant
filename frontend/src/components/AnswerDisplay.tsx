import { Copy, ThumbsUp, ThumbsDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

  const handleFeedback = (type: "up" | "down") => {
    toast.success(`Thank you for your feedback!`);
  };

  if (answers.length === 0) {
    return (
      <Card className="p-12 text-center">
        <div className="flex flex-col items-center gap-4 opacity-50">
          <div className="p-6 rounded-full bg-muted">
            <Sparkles className="h-12 w-12" />
          </div>
          <div>
            <p className="text-lg font-medium">No questions asked yet</p>
            <p className="text-sm text-muted-foreground">
              Upload a document and ask your first question
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold gradient-text">Answers</h2>
      <div className="space-y-4">
        {answers.map((answer, index) => (
          <Card key={index} className="p-6 space-y-4 hover:shadow-lg transition-shadow">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <Badge variant="outline" className="mb-2">
                    Question
                  </Badge>
                  <p className="font-semibold text-lg">{answer.question}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {answer.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>

            <div className="border-t pt-4">
              <Badge className="mb-3 gradient-primary">Answer</Badge>
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <ReactMarkdown>{answer.answer}</ReactMarkdown>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t">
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
                onClick={() => handleFeedback("up")}
              >
                <ThumbsUp className="h-4 w-4 mr-2" />
                Helpful
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleFeedback("down")}
              >
                <ThumbsDown className="h-4 w-4 mr-2" />
                Not Helpful
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const Sparkles = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
  </svg>
);
