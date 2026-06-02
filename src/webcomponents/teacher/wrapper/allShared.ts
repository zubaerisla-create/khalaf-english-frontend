// ─── Editor Mode ──────────────────────────────────────────────────────────────
// Used by all editor components to control create / edit / disabled state.

export type EditorMode = "create" | "edit" | "disabled";

// ─── Vocabulary Suggestion ────────────────────────────────────────────────────
// Represents a vocab word from the pool used for auto-suggest dropdowns.

export type VocabSuggestion = {
  id: string;
  wordName: string;
  definition: string;
  imageUrl?: string;
};

// ─── Mock Vocab Pool ──────────────────────────────────────────────────────────
// Replace / extend with your real store data when backend is ready.

export const MOCK_VOCAB: VocabSuggestion[] = [
  { id: "v1", wordName: "Precipitation", definition: "Any form of water — liquid or solid — falling from the sky" },
  { id: "v2", wordName: "Arid",          definition: "Extremely dry with little rainfall" },
  { id: "v3", wordName: "Blizzard",      definition: "Severe snowstorm with strong winds" },
  { id: "v4", wordName: "Typhoon",       definition: "Tropical storm in the northwest Pacific" },
  { id: "v5", wordName: "Drought",       definition: "Extended period of low rainfall" },
  { id: "v6", wordName: "Heatwave",      definition: "Prolonged period of excessively hot weather" },
  { id: "v7", wordName: "Humidity",      definition: "Amount of water vapour present in the air" },
  { id: "v8", wordName: "Cumulus",       definition: "Heaped white or grey cloud formations" },
];

// ─── Filter Suggestions ───────────────────────────────────────────────────────
// Matches query against word OR definition, returns up to 5 results.

export function filterSuggestions(
  query: string,
  vocab: VocabSuggestion[] = MOCK_VOCAB
): VocabSuggestion[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return vocab
    .filter(
      (v) =>
        v.wordName.toLowerCase().includes(q) ||
        v.definition.toLowerCase().includes(q)
    )
    .slice(0, 5);
}