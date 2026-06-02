// Extended student data — used by Students table and StudentInfo page.

export type StudentStatus = "active" | "at_risk";

export type StudentRecord = {
  id: string;
  name: string;
  email: string;
  className: string;
  classId: string;
  joinedAt: string;
  completedTasks: number;
  totalTasks: number;
  avgScore: number;
  overdueTasks: number;
  status: StudentStatus;
  skillBreakdown: { grammar: number; reading: number; vocabulary: number };
  performanceHistory: { month: string; grammar: number; reading: number; vocabulary: number }[];
};

export const mockStudentRecords: StudentRecord[] = [
  {
    id: "s1", name: "Alex Kim", email: "alex@school.edu",
    className: "Intermediate English B2", classId: "class-01", joinedAt: "2024-09-01",
    completedTasks: 7, totalTasks: 9, avgScore: 78, overdueTasks: 1, status: "active",
    skillBreakdown: { grammar: 82, reading: 74, vocabulary: 78 },
    performanceHistory: [
      { month: "Oct", grammar: 70, reading: 65, vocabulary: 72 },
      { month: "Nov", grammar: 75, reading: 70, vocabulary: 74 },
      { month: "Dec", grammar: 80, reading: 72, vocabulary: 76 },
      { month: "Jan", grammar: 82, reading: 74, vocabulary: 78 },
    ],
  },
  {
    id: "s2", name: "Maria Santos", email: "maria@school.edu",
    className: "Intermediate English B2", classId: "class-01", joinedAt: "2024-09-01",
    completedTasks: 9, totalTasks: 9, avgScore: 92, overdueTasks: 0, status: "active",
    skillBreakdown: { grammar: 94, reading: 90, vocabulary: 92 },
    performanceHistory: [
      { month: "Oct", grammar: 86, reading: 83, vocabulary: 88 },
      { month: "Nov", grammar: 89, reading: 86, vocabulary: 90 },
      { month: "Dec", grammar: 91, reading: 88, vocabulary: 91 },
      { month: "Jan", grammar: 94, reading: 90, vocabulary: 92 },
    ],
  },
  {
    id: "s3", name: "James Liu", email: "james@school.edu",
    className: "Advanced Grammar", classId: "class-02", joinedAt: "2024-09-02",
    completedTasks: 4, totalTasks: 9, avgScore: 55, overdueTasks: 3, status: "at_risk",
    skillBreakdown: { grammar: 60, reading: 50, vocabulary: 55 },
    performanceHistory: [
      { month: "Oct", grammar: 55, reading: 48, vocabulary: 50 },
      { month: "Nov", grammar: 58, reading: 49, vocabulary: 52 },
      { month: "Dec", grammar: 59, reading: 50, vocabulary: 54 },
      { month: "Jan", grammar: 60, reading: 50, vocabulary: 55 },
    ],
  },
  {
    id: "s4", name: "Fatima Hassan", email: "fatima@school.edu",
    className: "Intermediate English B2", classId: "class-01", joinedAt: "2024-09-03",
    completedTasks: 8, totalTasks: 9, avgScore: 88, overdueTasks: 0, status: "active",
    skillBreakdown: { grammar: 90, reading: 86, vocabulary: 88 },
    performanceHistory: [
      { month: "Oct", grammar: 82, reading: 78, vocabulary: 82 },
      { month: "Nov", grammar: 85, reading: 81, vocabulary: 84 },
      { month: "Dec", grammar: 88, reading: 84, vocabulary: 86 },
      { month: "Jan", grammar: 90, reading: 86, vocabulary: 88 },
    ],
  },
  {
    id: "s5", name: "Noah Patel", email: "noah@school.edu",
    className: "IELTS Preparation", classId: "class-03", joinedAt: "2024-09-03",
    completedTasks: 3, totalTasks: 9, avgScore: 41, overdueTasks: 4, status: "at_risk",
    skillBreakdown: { grammar: 45, reading: 38, vocabulary: 40 },
    performanceHistory: [
      { month: "Oct", grammar: 40, reading: 35, vocabulary: 38 },
      { month: "Nov", grammar: 42, reading: 36, vocabulary: 39 },
      { month: "Dec", grammar: 44, reading: 37, vocabulary: 40 },
      { month: "Jan", grammar: 45, reading: 38, vocabulary: 40 },
    ],
  },
  {
    id: "s6", name: "Yuki Tanaka", email: "yuki@school.edu",
    className: "IELTS Preparation", classId: "class-03", joinedAt: "2024-09-04",
    completedTasks: 6, totalTasks: 9, avgScore: 67, overdueTasks: 1, status: "active",
    skillBreakdown: { grammar: 70, reading: 65, vocabulary: 66 },
    performanceHistory: [
      { month: "Oct", grammar: 60, reading: 58, vocabulary: 60 },
      { month: "Nov", grammar: 63, reading: 61, vocabulary: 62 },
      { month: "Dec", grammar: 67, reading: 63, vocabulary: 64 },
      { month: "Jan", grammar: 70, reading: 65, vocabulary: 66 },
    ],
  },
  {
    id: "s7", name: "Lena Müller", email: "lena@school.edu",
    className: "Advanced Grammar", classId: "class-02", joinedAt: "2024-09-05",
    completedTasks: 8, totalTasks: 9, avgScore: 84, overdueTasks: 0, status: "active",
    skillBreakdown: { grammar: 88, reading: 80, vocabulary: 84 },
    performanceHistory: [
      { month: "Oct", grammar: 78, reading: 72, vocabulary: 76 },
      { month: "Nov", grammar: 81, reading: 75, vocabulary: 79 },
      { month: "Dec", grammar: 84, reading: 78, vocabulary: 82 },
      { month: "Jan", grammar: 88, reading: 80, vocabulary: 84 },
    ],
  },
  {
    id: "s8", name: "Carlos Reyes", email: "carlos@school.edu",
    className: "IELTS Preparation", classId: "class-03", joinedAt: "2024-09-06",
    completedTasks: 5, totalTasks: 9, avgScore: 63, overdueTasks: 2, status: "active",
    skillBreakdown: { grammar: 66, reading: 60, vocabulary: 63 },
    performanceHistory: [
      { month: "Oct", grammar: 58, reading: 54, vocabulary: 58 },
      { month: "Nov", grammar: 61, reading: 57, vocabulary: 60 },
      { month: "Dec", grammar: 63, reading: 58, vocabulary: 61 },
      { month: "Jan", grammar: 66, reading: 60, vocabulary: 63 },
    ],
  },
  {
    id: "s9", name: "Aisha Okonkwo", email: "aisha@school.edu",
    className: "Intermediate English B2", classId: "class-01", joinedAt: "2024-09-07",
    completedTasks: 2, totalTasks: 9, avgScore: 48, overdueTasks: 5, status: "at_risk",
    skillBreakdown: { grammar: 50, reading: 45, vocabulary: 49 },
    performanceHistory: [
      { month: "Oct", grammar: 44, reading: 40, vocabulary: 44 },
      { month: "Nov", grammar: 46, reading: 42, vocabulary: 46 },
      { month: "Dec", grammar: 48, reading: 43, vocabulary: 47 },
      { month: "Jan", grammar: 50, reading: 45, vocabulary: 49 },
    ],
  },
  {
    id: "s10", name: "Jin-Ho Park", email: "jinho@school.edu",
    className: "Advanced Grammar", classId: "class-02", joinedAt: "2024-09-08",
    completedTasks: 9, totalTasks: 9, avgScore: 96, overdueTasks: 0, status: "active",
    skillBreakdown: { grammar: 98, reading: 94, vocabulary: 96 },
    performanceHistory: [
      { month: "Oct", grammar: 90, reading: 86, vocabulary: 90 },
      { month: "Nov", grammar: 93, reading: 89, vocabulary: 92 },
      { month: "Dec", grammar: 95, reading: 92, vocabulary: 94 },
      { month: "Jan", grammar: 98, reading: 94, vocabulary: 96 },
    ],
  },
];