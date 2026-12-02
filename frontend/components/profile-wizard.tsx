"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import useSWR from "swr";
import { toast } from "sonner";
import { PhotoUpload } from "@/components/photo-upload";
import { ProgressLights } from "@/components/progress-lights";
import { QuestionStep } from "@/components/question-step";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useMe } from "@/hooks/use-me";
import { api } from "@/lib/api";
import type { Profile, Question } from "@/lib/types";

export function ProfileWizard() {
  const router = useRouter();
  const { me, mutate: mutateMe } = useMe();
  const { data: questions } = useSWR<Question[]>("/questions");
  const { data: profile } = useSWR<Profile>("/me/profile");

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [address, setAddress] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile && !loaded) {
      setAnswers(Object.fromEntries(profile.answers.map((a) => [a.question_id, a.answer])));
      setAddress(profile.address);
      setLoaded(true);
    }
  }, [profile, loaded]);

  if (!questions || !me || !loaded) {
    return <div className="h-64 animate-pulse rounded-2xl bg-card" />;
  }

  const total = questions.length + 2; // photo + questions + address
  const last = step === total - 1;
  const currentQuestion = step >= 1 && step <= questions.length ? questions[step - 1] : null;

  async function save() {
    await api("/me/profile", {
      method: "PUT",
      body: JSON.stringify({
        address,
        answers: Object.entries(answers).map(([id, answer]) => ({ question_id: Number(id), answer })),
      }),
    });
  }

  async function next() {
    setSaving(true);
    try {
      await save();
      if (!last) {
        setStep((s) => s + 1);
        return;
      }
      const firstMissing = questions!.findIndex((q) => !answers[q.id]?.trim());
      if (!me!.has_photo) {
        setStep(0);
        return toast.error("Add a photo first");
      }
      if (firstMissing !== -1) {
        setStep(firstMissing + 1);
        return toast.error("A question still needs an answer");
      }
      if (!address.trim()) return toast.error("We need your address so your Santa can ship to you");
      await mutateMe();
      toast.success("Your profile is ready 🎄");
      router.push("/waiting");
    } catch {
      toast.error("Couldn't save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <ProgressLights total={total} current={step} />

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
        >
          {step === 0 && <PhotoUpload />}
          {currentQuestion && (
            <QuestionStep
              index={step}
              total={questions.length}
              question={currentQuestion}
              value={answers[currentQuestion.id] ?? ""}
              onChange={(v) => setAnswers((a) => ({ ...a, [currentQuestion.id]: v }))}
            />
          )}
          {last && (
            <Card className="glow-gold">
              <CardHeader>
                <p className="font-hand text-xl text-accent">Last one, promise</p>
                <CardTitle className="text-2xl">Where should your gift be sent?</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={4}
                  maxLength={500}
                  placeholder="Full address with pincode and a phone number"
                />
                <p className="mt-2 text-xs text-muted-foreground">
                  Only the person who draws you will see this, after the draw.
                </p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between">
        <Button variant="ghost" disabled={step === 0 || saving} onClick={() => setStep((s) => s - 1)}>
          Back
        </Button>
        <Button onClick={next} disabled={saving}>
          {saving ? "Saving…" : last ? "Finish" : "Next"}
        </Button>
      </div>
    </div>
  );
}