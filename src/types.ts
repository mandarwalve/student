export interface Task {
  id: string;
  text: string;
  done: boolean;
  priority: 'High' | 'Medium' | 'Low';
  category: string;
  dueText: string;
  dueDate?: string; // ISO date string
}

export interface Habit {
  id: string;
  name: string;
  category: string;
  // Map of weekday abbreviations ('M', 'T', 'W', 'Th', 'F', 'S', 'Su') to daily completed status
  history: { [key: string]: boolean };
  streak: number;
}

export interface Exam {
  id: string;
  subject: string;
  location: string;
  dateTime: string; // Target ISO date or string
}

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
}

export interface AttendanceSubject {
  id: string;
  name: string;
  attended: number;
  total: number;
}

export interface WeeklyStudyHours {
  day: string; // 'M' | 'T' | 'W' | 'T' | 'F' | 'S' | 'S'
  hours: number;
}
