import {
  BookMarked,

  CheckCircle2,

  PenLine,
  Star,

} from "lucide-react";

export const typeColor: Record<string, string> = {
  GRAMMAR: "text-indigo-600",   // Professional and structured
  READING: "text-emerald-600",  // Calm and focused
  VOCABULARY: "text-amber-600", // Energetic and highlighted
};

export const TASKS = [
  {
    status: "In Progress",
    type: "Grammar",
    questionType: "MCQ",
    heading: "Sentence Structure Fundamentals",
    subheading: "Core rules of English sentence construction",
    dueDate: "Mar 12",
    current: 8,
    total: 20,
  },
  {
    status: "Pending",
    type: "Grammar",
    questionType: "MCQ",

    heading: "Advanced Punctuation Rules",
    subheading: "Master commas, semicolons, and em-dashes",
    dueDate: "Mar 14",
    current: 2,
    total: 15,
  },
  {
    status: "Review",
    type: "Reading",
    questionType: "MCQ",
    heading: "Reading Comprehension — Fiction",
    subheading: "Analyze short story excerpts and answer questions",
    dueDate: "Mar 10",
    current: 12,
    total: 12,
  },
  {
    status: "In Progress",
    type: "Vocabulary",
    questionType: "Fill-in-the-Blank",
    heading: "Vocabulary Builder: Academic Words",
    subheading: "Expand your vocabulary with context clues",
    dueDate: "Mar 16",
    current: 5,
    total: 25,
  },
];
export const ACTIVITY = [
  {
    icon: PenLine,
    title: "Completed Grammar Quiz",
    type: "Grammar",
    xpEarned: 120,
    timeAgo: "2 hours ago",
  },
  {
    icon: BookMarked,
    title: "Reading: The Old Man and the Sea",
    type: "Reading",
    xpEarned: 85,
    timeAgo: "5 hours ago",
  },
  {
    icon: CheckCircle2,
    title: "Punctuation Drill — Level 3",
    type: "Grammar",
    xpEarned: 60,
    timeAgo: "Yesterday",
  },
  {
    icon: Star,
    title: "Vocabulary Challenge: Academic Set",
    type: "Vocabulary",
    xpEarned: 200,
    timeAgo: "2 days ago",
  },
];

export const statusColor: Record<string, string> = {
  GRAMMAR: "bg-blue-100 text-blue-700",
  READING: "bg-green-100 text-green-700",
  VOCABULARY: "bg-purple-100 text-purple-700",
  // "PUNCTUATION": "bg-yellow-100 text-yellow-700",
};
