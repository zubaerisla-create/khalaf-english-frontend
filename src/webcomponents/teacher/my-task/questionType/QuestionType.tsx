/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { Plus, Undo2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { randomUUID } from "@/lib/uuid";

import {
  GapFillMCQQuestion,
  MatchingQuestion,
  MatchingQuestionData,
  MCQData,
  MCQQuestion,
  QAData,
  QuestionAnswer,
  WordSpelling,
  WordSpellingData,
  WordBoxQuestion,
  WordBoxConfig,
} from "@/webcomponents/teacher";

import { BaseQuestion, GapFillConfig } from "@/types/question";
import {
  MatchingConfig,
  MCQResponseApi,
  normalizeGapFillFromApi,
  normalizeMatchingFromApi,
  normalizeMCQFromApi,
  normalizeQAFromApi,
  QAResponseApi,
  normalizeWordBoxFromApi,
  WordBoxApiConfig,
} from "@/utils/config";

import { useParams } from "next/navigation";
import { useUpdateTaskMutation } from "@/api/task";
import { toast } from "sonner";
import {
  AppQuestionType,
  QuestionCsvUploader,
} from "@/webcomponents/question-imports";

interface QuestionTypeClientProps {
  questionType: string;
  taskType: string;
  initialData: any[];
}

export const QuestionTypeClient = ({
  questionType,
  taskType,
  initialData,
}: QuestionTypeClientProps) => {
  const params = useParams();
  const taskId = params.taskId as string;
  console.log(initialData,'Question Type')
  const { mutateAsync: updateTask, isPending } = useUpdateTaskMutation(taskId);
  const isReadingTask = taskType.toLowerCase() === "reading";

  /** UI STATE */
  const [questions, setQuestions] = useState<any[]>(initialData);

  /** TRACK API CHANGES */
  const [editedQuestions, setEditedQuestions] = useState<Record<string, any>>(
    {},
  );
  const [newQuestions, setNewQuestions] = useState<Record<string, any>>({});
  const [deleteQuestionIds, setDeleteQuestionIds] = useState<string[]>([]);

  /** DEFAULT CONFIG FOR NEW QUESTIONS */
  const getDefaultConfig = () => {
    if (questionType === "mcq" || questionType === "gap-fill") {
      return {
        question: "",
        options: ["", "", "", ""],
        correctIndex: -1,
        explanation: "",
      };
    }

    if (questionType === "question-answer") {
      return {
        question: "",
        answer: "",
      };
    }

    if (questionType === "matching") {
      return {
        question: "",
        pairs: [
          { id: randomUUID(), left: "", right: "" },
          { id: randomUUID(), left: "", right: "" },
        ],
      };
    }

    return {};
  };

  /** ADD QUESTION */
  const handleAddQuestion = () => {
    const newQuestion = {
      id: `new-${Date.now()}`,
      order: questions.length + 1,
      isNew: true,
      config: getDefaultConfig(),
    };

    setQuestions((prev) => [...prev, newQuestion]);
  };

  /** DELETE QUESTION */
  const handleDeleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));

    if (!id.startsWith("new-")) {
      setDeleteQuestionIds((prev) => [...prev, id]);
    }

    // remove from edited
    setEditedQuestions((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });

    // remove from new
    setNewQuestions((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  /** SAVE QUESTION */
  const handleQuestionSave = (
    id: string,
    type: string,
    order: number,
    data: any,
    isNew?: boolean,
  ) => {
    if (isNew) {
      setNewQuestions((prev) => ({
        ...prev,
        [id]: { type, order, data },
      }));
    } else {
      setEditedQuestions((prev) => ({
        ...prev,
        [id]: { id, type, order, data },
      }));
    }
  };


  /** BUILD PAYLOAD */
  const buildPayload = () => {
    const updateQuestions = Object.values(editedQuestions)
      .filter((q: any) => !deleteQuestionIds.includes(q.id))
      .map((q: any) => {
        const { criterionId, ...restConfig } = q.data || {};

        return {
          id: q.id,
          type: q.type,
          order: q.order,
          // Only pass criterionId if it's a truthy string. If empty/null, omit it or send null.
          ...(criterionId ? { criterionId } : { criterionId: null }),
          config: JSON.stringify(restConfig),
        };
      });

    const newQuestionsPayload = Object.values(newQuestions).map((q: any) => {
      const { criterionId, ...restConfig } = q.data || {};

      return {
        type: q.type,
        order: q.order,
        // Only pass criterionId if it's a truthy string.
        ...(criterionId ? { criterionId } : { criterionId: null }),
        config: JSON.stringify(restConfig),
      };
    });

    return {
      updateQuestions,
      newQuestions: newQuestionsPayload,
      deleteQuestionIds,
    };
  };

  /** SUBMIT */
  const handleUpdateTask = async () => {
    const payload = buildPayload();

    await updateTask(
      {
        payload: payload as unknown as FormData,
      },
      {
        onSuccess: () => {
          toast.success("Questions updated successfully!");
          // Reset tracking states
          setEditedQuestions({});
          setNewQuestions({});
          setDeleteQuestionIds([]);
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 flex flex-col gap-6 px-3.5">
      <div>
        <QuestionCsvUploader
          questionType={questionType as AppQuestionType}
          onImport={(importedQuestions) => {
            const mapped = importedQuestions.map((config, index) => ({
              id: `new-${randomUUID()}`,
              order: questions.length + index + 1,
              isNew: true,
              config,
            }));

            setQuestions((prev) => [...prev, ...mapped]);

            setNewQuestions((prev) => {
              const next = { ...prev };

              mapped.forEach((q) => {
                next[q.id] = {
                  type:
                    questionType === "mcq"
                      ? "MCQ"
                      : questionType === "gap-fill"
                        ? "GAP_FILL"
                        : questionType === "matching"
                          ? "MATCHING"
                          : questionType === "question-answer"
                            ? "QUESTION_ANSWER"
                            : "WORD_BOX_MATCH",
                  order: q.order,
                  data: q.config,
                };
              });

              return next;
            });
          }}
        />
      </div>

      {/* QUESTIONS */}
      <div className="px-6 flex flex-col gap-8">
        {questions.map((data: any, index) => {
          const questionId = data.id;
          const order = data.order;
          const isNew = data.isNew;

          const normalizedData =
            !isNew &&
            (questionType === "mcq"
              ? normalizeMCQFromApi(data as BaseQuestion<MCQResponseApi>)
              : questionType === "gap-fill"
                ? normalizeGapFillFromApi(data as BaseQuestion<GapFillConfig>)
                : questionType === "matching"
                  ? normalizeMatchingFromApi(
                      data as BaseQuestion<MatchingConfig>,
                    )
                  : questionType === "question-answer"
                    ? normalizeQAFromApi(data as BaseQuestion<QAResponseApi>)
                    : questionType === "word-box-match"
                      ? normalizeWordBoxFromApi(
                          data as BaseQuestion<WordBoxApiConfig>,
                        )
                    : null);

          const initial = isNew
            ? data.config
            : (normalizedData ?? data.config ?? {});

          return (
            <div key={questionId} className="relative group">
              {/* INDEX */}
              <div className="absolute -left-12 top-4 w-8 h-8 rounded-full bg-white border shadow-sm flex items-center justify-center text-xs font-bold">
                {index + 1}
              </div>

              {/* DELETE */}
              <button
                onClick={() => handleDeleteQuestion(questionId)}
                className="absolute right-0 top-0 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* MCQ */}
              {questionType === "mcq" && (
                <MCQQuestion
                  mode={isNew ? "create" : "edit"}
                  initialData={initial as MCQData}
                  showCriterion={isReadingTask}
                  onSave={(v) =>
                    handleQuestionSave(questionId, "MCQ", order, v, isNew)
                  }
                />
              )}

              {/* GAP FILL */}
              {questionType === "gap-fill" && (
                <GapFillMCQQuestion
                  mode={isNew ? "create" : "edit"}
                  initialData={initial as MCQData}
                  showCriterion={isReadingTask}
                  onSave={(v) =>
                    handleQuestionSave(questionId, "GAP_FILL", order, v, isNew)
                  }
                />
              )}

              {/* MATCHING */}
              {questionType === "matching" && (
                <MatchingQuestion
                  mode={isNew ? "create" : "edit"}
                  initialData={initial as MatchingQuestionData}
                  showCriterion={isReadingTask}
                  onSave={(v) =>
                    handleQuestionSave(questionId, "MATCHING", order, v, isNew)
                  }
                />
              )}

              {/* QA */}
              {questionType === "question-answer" && (
                <QuestionAnswer
                  mode={isNew ? "create" : "edit"}
                  initialData={initial as QAData}
                  showCriterion={isReadingTask}
                  onSave={(v) =>
                    handleQuestionSave(
                      questionId,
                      "QUESTION_ANSWER",
                      order,
                      v,
                      isNew,
                    )
                  }
                />
              )}

              {/* WORD BOX */}
              {questionType === "word-box-match" && (
                <WordBoxQuestion
                  mode={isNew ? "create" : "edit"}
                  initialData={initial as WordBoxConfig}
                  showCriterion={isReadingTask}
                  onSave={(v) =>
                    handleQuestionSave(
                      questionId,
                      "WORD_BOX_MATCH",
                      order,
                      v,
                      isNew,
                    )
                  }
                />
              )}
            </div>
          );
        })}

        <Separator className="my-4" />

        <Button
          variant="ghost"
          onClick={handleAddQuestion}
          className="w-full border-dashed rounded-lg h-11 flex items-center gap-2 bg-white/50 hover:bg-white"
        >
          <Plus className="w-4 h-4" />
          Add another {questionType.replace("-", " ")}
        </Button>
      </div>

      {/* SAVE */}
      <div className="px-6 mt-10">
        <Button size="sm" onClick={handleUpdateTask} disabled={isPending}>
          {isPending ? "Updating..." : "Update Questions"}
        </Button>
      </div>
    </div>
  );
};
