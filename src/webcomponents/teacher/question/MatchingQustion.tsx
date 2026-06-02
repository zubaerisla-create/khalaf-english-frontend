"use client";

import { useState } from "react";
import Xarrow, { Xwrapper } from "react-xarrows";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, X } from "lucide-react";

import { VocabSuggestionInput } from "../wrapper/VocubularySuggestion";
import { PercentageBar } from "../wrapper/PercentageBar";
import { EditorMode, VocabSuggestion } from "../wrapper/allShared";
import { CriteriaInfiniteSelect } from "./CriteriaInfiniteSelect";

type RightItem =
  | { type: "definition"; value: string }
  | { type: "image"; value: string };

export interface MatchingQuestionData {
  question: string;
  leftItems: string[];
  rightItems: RightItem[];
  matches: Record<number, number>;
  criterionId?: string;
}

interface Props {
  mode?: EditorMode;
  initialData?: MatchingQuestionData;
  percentage?: number;
  onSave?: (data: MatchingQuestionData) => void;
  onCancel?: () => void;
  vocabSuggestions?: VocabSuggestion[];
  onSearchSuggestion?: (value: string) => void;
  showCriterion?: boolean;
}

const DEFAULT: MatchingQuestionData = {
  question: "",
  leftItems: ["", "", "", ""],
  rightItems: [
    { type: "definition", value: "" },
    { type: "definition", value: "" },
    { type: "definition", value: "" },
    { type: "definition", value: "" },
  ],
  matches: {},
};

export const MatchingQuestion = ({
  mode = "create",
  initialData = DEFAULT,
  percentage,
  onSave,
  onCancel,
  vocabSuggestions,
  onSearchSuggestion,
  showCriterion = false,
}: Props) => {
  console.log("Rendering MatchingQuestion with initialData:", initialData);
  const [currentMode, setCurrentMode] = useState<EditorMode>(mode);
  const [data] = useState(initialData);
  const [draft, setDraft] = useState(initialData);

  const [dragLeft, setDragLeft] = useState<number | null>(null);

  const isDisabled = currentMode === "disabled";
  const isEditing = currentMode === "edit" || currentMode === "create";

  const handleSave = (updates: Partial<MatchingQuestionData>) => {
    const updated = { ...draft, ...updates };
    setDraft(updated);
    onSave?.(updated);
  };

  const setLeft = (i: number, value: string) => {
    const left = [...draft.leftItems];
    left[i] = value;
    handleSave({ leftItems: left });
  };

  const setRight = (i: number, value: RightItem) => {
    const right = [...draft.rightItems];
    right[i] = value;
    handleSave({ rightItems: right });
  };

  const handleAddPair = () => {
    const newLeftItems = [...draft.leftItems, ""];
    const newRightItems = [
      ...draft.rightItems,
      { type: "definition" as const, value: "" },
    ];
    handleSave({ leftItems: newLeftItems, rightItems: newRightItems });
  };

  const startDrag = (i: number) => {
    if (!isEditing) return;
    setDragLeft(i);
  };

  const endDrag = (rightIndex: number) => {
    if (dragLeft === null) return;

    // Check if right item is already matched to a DIFFERENT left item
    const existingMatchEntry = Object.entries(draft.matches).find(
      ([leftIdx, rightIdx]) => rightIdx === rightIndex && Number(leftIdx) !== dragLeft
    );

    if (existingMatchEntry) {
      // Right item is already taken by another left item
      const [existingLeftIdx] = existingMatchEntry;
      
      // Ask user if they want to swap
      const shouldSwap = confirm(
        `This option is already matched to item ${Number(existingLeftIdx) + 1}. Do you want to move it to item ${dragLeft + 1}?`
      );
      
      if (shouldSwap) {
        // Remove the existing match
        const newMatches = { ...draft.matches };
        delete newMatches[Number(existingLeftIdx)];
        // Add the new match
        newMatches[dragLeft] = rightIndex;
        handleSave({ matches: newMatches });
      }
      
      setDragLeft(null);
      return;
    }

    // If same left item is trying to match to same right item, remove the match (unmatch)
    if (draft.matches[dragLeft] === rightIndex) {
      const newMatches = { ...draft.matches };
      delete newMatches[dragLeft];
      handleSave({ matches: newMatches });
      setDragLeft(null);
      return;
    }

    // Remove any existing match for this left item
    const newMatches = { ...draft.matches };
    if (newMatches[dragLeft] !== undefined) {
      delete newMatches[dragLeft];
    }
    
    // Add the new match
    newMatches[dragLeft] = rightIndex;
    handleSave({ matches: newMatches });
    setDragLeft(null);
  };

  const active = isDisabled ? data : draft;

  return (
    <Card className="w-full">
      <CardHeader className="flex justify-between items-center">
        <div>
          <p className="text-sm font-semibold">Matching Question</p>
          <p className="text-xs text-muted-foreground">
            Drag to connect words with definitions or images
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={isDisabled ? "secondary" : "success"}>
            {currentMode === "create"
              ? "New"
              : currentMode === "edit"
                ? "Editing"
                : "Saved"}
          </Badge>

          {isDisabled && (
            <Button
              size="icon"
              variant="ghost"
              onClick={() => {
                setDraft(data);
                setCurrentMode("edit");
              }}
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Question */}
        <div className="space-y-1">
          <Label className="text-xs font-semibold">Instruction</Label>

          {isDisabled ? (
            <div className="border rounded px-3 py-2 bg-muted/60 text-sm">
              {active.question}
            </div>
          ) : (
            <Input
              value={draft.question}
              onChange={(e) => handleSave({ question: e.target.value })}
              placeholder="Match words with definitions"
            />
          )}
        </div>

        {showCriterion && (
          <CriteriaInfiniteSelect
            value={draft.criterionId}
            disabled={isDisabled}
            onChange={(criterionId) => handleSave({ criterionId })}
          />
        )}

        <Xwrapper>
          <div className="grid grid-cols-2 gap-16 relative">
            {/* LEFT */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-center text-muted-foreground">
                LEFT
              </p>

              {active.leftItems.map((item, i) => {
                const matchedRight = active.matches[i];
                const isMatched = matchedRight !== undefined;
                
                return (
                  <div
                    key={i}
                    id={`left-${i}`}
                    onMouseDown={() => startDrag(i)}
                    className={`border rounded px-3 py-2 bg-white cursor-pointer relative ${
                      dragLeft === i ? "ring-2 ring-emerald-500" : ""
                    } ${isMatched ? 'border-emerald-500 border-2' : ''}`}
                  >
                    {isMatched && (
                      <div className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {matchedRight + 1}
                      </div>
                    )}
                    
                    {isDisabled ? (
                      item
                    ) : (
                      <VocabSuggestionInput
                        value={item}
                        suggestions={vocabSuggestions}
                        onSearchSuggestion={onSearchSuggestion}
                        onSelectSuggestion={(s) => setLeft(i, s.wordName)}
                        onChange={(newValue) => setLeft(i, newValue)}
                        placeholder={`Word ${i + 1}`}
                        disabled={isDisabled}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* RIGHT */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-center text-muted-foreground">
                RIGHT
              </p>

              {active.rightItems.map((item, i) => {
                // Find which left item is matched to this right item
                const matchedLeft = Object.entries(active.matches).find(
                  ([, rightIdx]) => rightIdx === i
                );
                const isMatched = !!matchedLeft;
                const matchedLeftIndex = matchedLeft ? Number(matchedLeft[0]) : null;
                
                return (
                  <div
                    key={i}
                    id={`right-${i}`}
                    onMouseUp={() => endDrag(i)}
                    className={`border rounded px-3 py-2 bg-white cursor-pointer relative ${
                      isMatched ? 'border-emerald-500 border-2' : ''
                    }`}
                  >
                    {isMatched && (
                      <div className="absolute -top-2 -left-2 bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {matchedLeftIndex! + 1}
                      </div>
                    )}
                    
                    {item.type === "definition" ? (
                      <VocabSuggestionInput
                        value={item.value}
                        suggestions={vocabSuggestions}
                        onSearchSuggestion={onSearchSuggestion}
                        onSelectSuggestion={(suggestion, type) => {
                          if (type === 'definition') {
                            setRight(i, { type: "definition", value: suggestion.definition });
                          } else if (type === 'image') {
                            setRight(i, { type: "image", value: suggestion.imageUrl || '' });
                          }
                        }}
                        onChange={(newValue) => {
                          setRight(i, { type: "definition", value: newValue });
                        }}
                        placeholder={`Option ${i + 1}`}
                        disabled={isDisabled}
                      />
                    ) : (
                      <div className="relative">
                        <img
                          src={item.value}
                          alt="Vocabulary"
                          className="h-20 w-full object-contain"
                        />
                        {isEditing && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="absolute top-0 right-0"
                            onClick={() => setRight(i, { type: "definition", value: "" })}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ARROWS */}
            {Object.entries(active.matches).map(([l, r]) => (
              <Xarrow
                key={`${l}-${r}`}
                start={`left-${l}`}
                end={`right-${r}`}
                strokeWidth={2}
                path="smooth"
                curveness={0.6}
                color="#10b981"
              />
            ))}
          </div>
        </Xwrapper>

        {isEditing && (
          <Button
            size="sm"
            variant="outline"
            onClick={handleAddPair}
            className="w-full"
          >
            + Add another pair
          </Button>
        )}

        {isDisabled && typeof percentage === "number" && (
          <PercentageBar percentage={percentage} />
        )}

        {isEditing && currentMode === "edit" && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setDraft(data);
              setCurrentMode("disabled");
              onCancel?.();
            }}
          >
            <X className="w-3.5 h-3.5 mr-1" />
            Cancel
          </Button>
        )}
      </CardContent>
    </Card>
  );
};