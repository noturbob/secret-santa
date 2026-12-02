import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import type { Question } from "@/lib/types";

type Props = {
  index: number;
  total: number;
  question: Question;
  value: string;
  onChange: (v: string) => void;
};

export function QuestionStep({ index, total, question, value, onChange }: Props) {
  return (
    <Card className="glow-gold">
      <CardHeader>
        <p className="font-hand text-xl text-accent">
          Question {index} of {total}
        </p>
        <CardTitle className="text-2xl leading-snug">{question.prompt}</CardTitle>
      </CardHeader>
      <CardContent>
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={600}
          rows={5}
          placeholder="Take your time…"
          autoFocus
        />
        <p className="mt-2 text-right text-xs text-muted-foreground">{value.length}/600</p>
      </CardContent>
    </Card>
  );
}