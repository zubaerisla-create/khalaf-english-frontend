/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  Lightbulb,
} from "lucide-react";
import { AttemptResult } from "@/types/attempt";

export const ResultScreen = ({ result }: { result: AttemptResult }) => {
  const { score, total, percentage, results } = result;

  const grade =
    percentage >= 90
      ? {
          label: "Excellent!",
          variant: "success",
          barColor: "bg-emerald-500",
          emoji: "🏆",
        }
      : percentage >= 70
        ? {
            label: "Good Work!",
            variant: "info",
            barColor: "bg-primary",
            emoji: "👍",
          }
        : percentage >= 50
          ? {
              label: "Keep Practicing",
              variant: "warning",
              barColor: "bg-amber-500",
              emoji: "💪",
            }
          : {
              label: "Needs Review",
              variant: "destructive",
              barColor: "bg-destructive",
              emoji: "📖",
            };

  const formatMatching = (pairs: string | string[] | null | undefined) => {
    if (!pairs) return null;

    const items = Array.isArray(pairs) ? pairs : [pairs];

    return items.map((p) => {
      const [left, right] = p.split("::");
      return `${left} → ${right}`;
    });
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <Card>
        <CardContent className="p-6 text-center space-y-4">
          <div className="text-4xl">{grade.emoji}</div>

          <div>
            <p className="text-5xl font-black">{percentage}%</p>

            <Badge
              variant={
                grade.variant as "info" | "success" | "warning" | "destructive"
              }
              className="mt-2"
            >
              {grade.label}
            </Badge>
          </div>

          <p className="text-muted-foreground text-sm">
            {score} out of {total} questions correct
          </p>

          <div className="h-2.5 bg-muted rounded-full overflow-hidden max-w-xs mx-auto">
            <div
              className={cn("h-full transition-all", grade.barColor)}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* EXAM BREAKDOWN */}
      {(result as any).examBreakdown && (
        <Card
          className={
            (result as any).examBreakdown.isPassed
              ? "border-emerald-200 bg-emerald-50/30"
              : "border-destructive/25 bg-destructive/5"
          }
        >
          <CardContent className="p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-lg font-bold">Exam Breakdown</p>
                <p className="text-sm text-muted-foreground">
                  Awarding Body:{" "}
                  <span className="font-medium text-foreground">
                    {(result as any).examBreakdown.awardingBody}
                  </span>
                </p>
              </div>
              <Badge
                variant={
                  (result as any).examBreakdown.isPassed
                    ? ("success" as any)
                    : "destructive"
                }
                className="text-base px-3 py-1"
              >
                {(result as any).examBreakdown.isPassed ? "PASSED" : "FAILED"}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm border-y py-3">
              <div className="space-y-1">
                <p className="text-muted-foreground">Target Pass Mark</p>
                <p className="font-bold text-lg">
                  {(result as any).examBreakdown.passMarkRequired ?? "N/A"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Your Score</p>
                <p className="font-bold text-lg">{score}</p>
              </div>
            </div>

            {/* CRITERIA */}
            {((result as any).examBreakdown.achievedCriteria?.length > 0 ||
              (result as any).examBreakdown.missingCriteria?.length > 0) && (
              <div className="space-y-3 pt-2">
                <p className="text-sm font-semibold">Criteria Assessment</p>

                {(result as any).examBreakdown.achievedCriteria?.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs text-muted-foreground">Achieved</p>
                    <div className="flex flex-wrap gap-2">
                      {(result as any).examBreakdown.achievedCriteria.map(
                        (crit: string) => (
                          <div
                            key={crit}
                            className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
                          >
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            {crit}
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}

                {(result as any).examBreakdown.missingCriteria?.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs text-muted-foreground">Missing</p>
                    <div className="flex flex-wrap gap-2">
                      {(result as any).examBreakdown.missingCriteria.map(
                        (crit: string) => (
                          <div
                            key={crit}
                            className="inline-flex items-center rounded-md border border-destructive/20 bg-destructive/10 px-2.5 py-0.5 text-xs font-semibold text-destructive"
                          >
                            <XCircle className="w-3 h-3 mr-1" />
                            {crit}
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* REVIEW */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          Question Review
        </p>

        {results.map((r, index) => {
          const isMatching = r.type === "MATCHING";

          return (
            <div
              key={r.questionId}
              className={cn(
                "rounded-xl border p-4 space-y-3",
                r.correct
                  ? "border-emerald-200 bg-emerald-50/60"
                  : "border-destructive/25 bg-destructive/5",
              )}
            >
              {/* QUESTION HEADER */}
              <div className="flex items-start gap-3">
                {r.correct ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-destructive mt-0.5" />
                )}

                <p className="text-sm font-medium">
                  {index + 1}. {r.question}
                </p>
              </div>

              {/* ANSWER BLOCK */}
              <div className="ml-8 space-y-1 text-sm">
                {/* USER ANSWER */}

                <div
                  className={cn(
                    r.correct ? "text-emerald-700" : "text-destructive",
                  )}
                >
                  <span className="font-semibold">Your answer:</span>

                  {isMatching ? (
                    <ul className="list-disc ml-5">
                      {formatMatching(r.userAnswer)?.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  ) : (
                    <span className="ml-1">{r.userAnswer ?? "No answer"}</span>
                  )}
                </div>

                {/* CORRECT ANSWER */}

                {!r.correct && r.correctAnswers?.length > 0 && (
                  <div className="text-emerald-700">
                    <span className="font-semibold">Correct answer:</span>

                    {isMatching ? (
                      <ul className="list-disc ml-5">
                        {formatMatching(r.correctAnswers)?.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    ) : (
                      <span className="ml-1">
                        {r.correctAnswers.join(", ")}
                      </span>
                    )}
                  </div>
                )}

                {/* EXPLANATION */}

                {r.note && (
                  <div className="flex items-start gap-2 mt-2 text-xs bg-background border rounded-lg p-2 text-muted-foreground">
                    <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5" />
                    <span>{r.note}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ACTIONS */}
      <div className="flex justify-between pt-2">
        <Button variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Tasks
        </Button>
      </div>
    </div>
  );
};
