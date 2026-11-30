import { useState } from "react";
import { Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

interface Answer {
  question: string;
  answer: string;
  timestamp: Date;
}

interface ConversationHistoryProps {
  answers: Answer[];
  onClearHistory: () => void;
}

export const ConversationHistory = ({
  answers,
  onClearHistory,
}: ConversationHistoryProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAnswers = answers.filter(
    (answer) =>
      answer.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      answer.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card className="workspace-panel history-panel space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="panel-title">History</h2>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Clear history"
            onClick={onClearHistory}
            disabled={answers.length === 0}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            aria-label="Search history"
            placeholder="Search history"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        {filteredAnswers.length === 0 ? (
          <div className="border-t pt-4 text-muted-foreground">
            <p className="text-sm">
              {answers.length === 0
                ? "No conversations yet"
                : "No matching conversations"}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredAnswers.map((answer, index) => (
              <div
                key={index}
                className="p-3 rounded-lg bg-muted border border-border"
              >
                <p className="font-medium text-sm line-clamp-2 mb-1">
                  {answer.question}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                  {answer.answer}
                </p>
                <p className="text-xs text-muted-foreground">
                  {answer.timestamp.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {answers.length > 0 && (
        <div className="pt-3 border-t text-xs text-muted-foreground">
          {answers.length} conversation{answers.length !== 1 ? "s" : ""}
        </div>
      )}
    </Card>
  );
};
