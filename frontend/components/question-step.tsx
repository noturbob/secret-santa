import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Question } from "@/lib/types";
import { cn } from "@/lib/utils";

const TONES = ["bg-lavender", "bg-mint", "bg-gold", "bg-electric", "bg-white"];

type Props = {
  index: number;
  total: number;
  question: Question;
  value: string;
  onChange: (v: string) => void;
};

export function QuestionStep({ index, total, question, value, onChange }: Props) {
  return (
    <Card className={cn("gap-6", TONES[(index - 1) % TONES.length])}>
      <CardHeader className="gap-3">
        <Badge variant="outline">
          {index} of {total}
        </Badge>
        <CardTitle className="text-3xl">{question.prompt}</CardTitle>
      </CardHeader>
      <CardContent>
        <Textarea
          aria-label={question.prompt}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={600}
          rows={5}
          placeholder="Take your time"
        />
        <p className="mt-2 text-right text-xs font-bold">{value.length}/600</p>
      </CardContent>
    </Card>
  );
}