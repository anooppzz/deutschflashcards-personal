// Barrel export for all training modes.
export { default as DeckView } from "./cards/DeckView";
export { buildDeckViews, initialSlice, visibleCards } from "./cards/deckViews";

export { default as ArticleTrainer } from "./article/ArticleTrainer";
export { default as ArticleSummary } from "./article/ArticleSummary";
export * from "./article/buildRound";

export { default as QuizTrainer } from "./quiz/QuizTrainer";
export { default as QuizSummary } from "./quiz/QuizSummary";
export { buildQuiz } from "./quiz/buildQuiz";

export { default as ReverseTrainer } from "./reverse/ReverseTrainer";
export { default as ReverseSummary } from "./reverse/ReverseSummary";

export { default as ClozeTrainer } from "./cloze/ClozeTrainer";
export { default as ClozeSummary } from "./cloze/ClozeSummary";
export { buildClozePool, buildClozeRound, saveClozeSizePref, resolveClozeRoundSize, isClozeCorrect, findAlternateWordMatch } from "./cloze/buildRound";

export { default as WordSearchTrainer } from "./wordsearch/WordSearchTrainer";
export { default as WordSearchSummary } from "./wordsearch/WordSearchSummary";
export { buildWordSearchPool, buildWordSearchRound, resolveWordSearchSize } from "./wordsearch/buildGrid";

export { default as GrammarView } from "./grammar/GrammarView";
export { default as SearchResults } from "./search/SearchResults";
export { default as SearchOverlay } from "./search/SearchOverlay";
export { default as SearchStart } from "./search/SearchStart";
export { default as ReviewSession } from "./review/ReviewSession";

export { default as FormsTrainer } from "./forms/FormsTrainer";
export { buildFormsPool, FORM_KINDS } from "./forms/buildForms";

export { default as MistakeBook } from "./mistakes/MistakeBook";

export { default as SatzbauTrainer } from "./satzbau/SatzbauTrainer";
export { buildSatzbauPool } from "./satzbau/buildSatzbau";
export { default as ReadingView } from "./reading/ReadingView";
export { default as ChunkView } from "./saetze/ChunkView";
export { default as DtzTrainer } from "./exam/DtzTrainer";
export { default as ListView } from "./lists/ListView";
export { default as FamilyView } from "./families/FamilyView";
