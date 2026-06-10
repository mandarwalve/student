import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Check, Clock, Plus, Bell, Menu, MoreVertical, 
  Trash2, DollarSign, Calendar, Sliders, ChevronRight, Award
} from 'lucide-react';
import { 
  Task, Habit, Exam, ExpenseItem, AttendanceSubject, WeeklyStudyHours 
} from '../types';

interface DashboardViewProps {
  tasks: Task[];
  setTasks: (t: Task[]) => void;
  habits: Habit[];
  setHabits: (h: Habit[]) => void;
  exams: Exam[];
  setExams: (e: Exam[]) => void;
  expenses: ExpenseItem[];
  setExpenses: (ex: ExpenseItem[]) => void;
  attendance: AttendanceSubject[];
  setAttendance: (a: AttendanceSubject[]) => void;
  studyHours: WeeklyStudyHours[];
  setStudyHours: (sh: WeeklyStudyHours[]) => void;
  profileName: string;
  setActiveTab: (tab: 'dashboard' | 'tasks' | 'habits' | 'profile') => void;
  onAddTaskClick: () => void;
}

export default function DashboardView({
  tasks,
  setTasks,
  habits,
  setHabits,
  exams,
  setExams,
  expenses,
  setExpenses,
  attendance,
  setAttendance,
  studyHours,
  setStudyHours,
  profileName,
  setActiveTab,
  onAddTaskClick
}: DashboardViewProps) {
  // Local active index for updating study hours inline
  const [editingDayIndex, setEditingDayIndex] = useState<number | null>(null);
  const [editingHoursVal, setEditingHoursVal] = useState<string>('');
  
  // Timer state for the next closest exam
  const [nextExam, setNextExam] = useState<Exam | null>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    overdue: false
  });

  // Calculate stats
  const totalAttendance = attendance.length > 0 
    ? Math.round((attendance.reduce((sum, item) => sum + item.attended, 0) / 
                  attendance.reduce((sum, item) => sum + item.total, 0)) * 100) 
    : 0;

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const completedTasksCount = tasks.filter(t => t.done).length;
  const totalTasksCount = tasks.length;

  // Find next upcoming exam
  useEffect(() => {
    if (exams.length === 0) {
      setNextExam(null);
      return;
    }
    // Sort exams by date
    const sorted = [...exams].sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
    // Find first one that is in the future, or default to the first one available
    const future = sorted.find(e => new Date(e.dateTime).getTime() > Date.now());
    setNextExam(future || sorted[0]);
  }, [exams]);

  // Exam Countdown ticking loop
  useEffect(() => {
    if (!nextExam) return;

    const calculateTimeLeft = () => {
      const difference = new Date(nextExam.dateTime).getTime() - Date.now();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, overdue: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds, overdue: false });
    };

    calculateTimeLeft();
    const intervalId = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(intervalId);
  }, [nextExam]);

  // Toggle single task
  const toggleTask = (taskId: string) => {
    const updated = tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t);
    setTasks(updated);
  };

  // Change task priority or delete via quick menu
  const [activeTaskMenu, setActiveTaskMenu] = useState<string | null>(null);

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(t => t.id !== taskId));
    setActiveTaskMenu(null);
  };

  const cyclePriority = (taskId: string) => {
    const priorities: ('High' | 'Medium' | 'Low')[] = ['High', 'Medium', 'Low'];
    const updated = tasks.map(t => {
      if (t.id === taskId) {
        const currentIndex = priorities.indexOf(t.priority);
        const nextIndex = (currentIndex + 1) % priorities.length;
        return { ...t, priority: priorities[nextIndex] };
      }
      return t;
    });
    setTasks(updated);
    setActiveTaskMenu(null);
  };

  // Edit study hours inline
  const saveHours = (index: number) => {
    const hrsNum = parseFloat(editingHoursVal);
    if (!isNaN(hrsNum) && hrsNum >= 0 && hrsNum <= 24) {
      setStudyHours(studyHours.map((sh, idx) => idx === index ? { ...sh, hours: hrsNum } : sh));
    }
    setEditingDayIndex(null);
  };

  // Calculate Avg Weekly hours
  const avgWeeklyHours = studyHours.length > 0 
    ? (studyHours.reduce((sum, h) => sum + h.hours, 0) / studyHours.length).toFixed(1)
    : "0.0";

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Welcome Card & Motivation Quote with custom 3D banner rendering */}
      <section className="glass-card rounded-2xl overflow-hidden relative">
        {/* Academic High-Fidelity Banner Image */}
        <div className="h-32 sm:h-40 w-full relative overflow-hidden bg-black/20">
          <img 
            src="/src/assets/images/academic_banner_1781078903182.png" 
            alt="Academic Landscape Banner Illustration" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80 scale-102 hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
        </div>
        
        <div className="p-6 pt-3 relative z-10">
          <div className="flex justify-between items-start">
            <div className="space-y-0.5">
              <h1 className="text-3xl font-bold tracking-tight text-white font-sans">
                Good morning, {profileName}.
              </h1>
              <p className="text-sm text-on-surface-variant font-medium">
                Ready to crush your goals today?
              </p>
            </div>
            <div className="bg-primary/20 px-3 py-1 rounded-full border border-primary/35 text-xs font-semibold text-primary flex items-center gap-1 shadow-sm">
              <Award className="w-3.5 h-3.5" />
              <span>Academic Elite</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-start gap-3 p-4 bg-primary/10 rounded-xl border-l-4 border-primary">
            <span className="text-primary text-xl font-serif">“</span>
            <p className="text-sm text-on-surface-variant italic font-medium">
              "Success is not final, failure is not fatal: it is the courage to continue that counts."
            </p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Attendance (88%) */}
        <div 
          onClick={() => setActiveTab('profile')} 
          className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28 cursor-pointer hover:border-primary/40 hover:bg-white/5 transition-all outline-none"
        >
          <div className="flex justify-between items-start">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="text-xs font-semibold text-on-surface-variant tracking-wider uppercase">Attendance</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{totalAttendance}%</span>
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
          </div>
        </div>

        {/* Expenses ($120) */}
        <div 
          onClick={() => setActiveTab('profile')} 
          className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28 cursor-pointer hover:border-primary/40 hover:bg-white/5 transition-all"
        >
          <div className="flex justify-between items-start">
            <DollarSign className="w-5 h-5 text-primary" />
            <span className="text-xs font-semibold text-on-surface-variant tracking-wider uppercase">Expenses</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-white">${totalExpenses}</span>
            <span className="text-[10px] text-on-surface-variant">total</span>
          </div>
        </div>

        {/* Tasks (4/12 done) */}
        <div 
          onClick={() => setActiveTab('tasks')} 
          className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28 cursor-pointer hover:border-primary/40 hover:bg-white/5 transition-all"
        >
          <div className="flex justify-between items-start">
            <Check className="w-5 h-5 text-primary" />
            <span className="text-xs font-semibold text-on-surface-variant tracking-wider uppercase">Tasks</span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold text-white">
              {completedTasksCount}/{totalTasksCount}
            </span>
            <span className="text-xs font-medium text-on-surface-variant">Done</span>
          </div>
        </div>

        {/* Exam In countdown (5 days) */}
        <div 
          onClick={() => setActiveTab('profile')} 
          className="glass-card rounded-2xl p-4 flex flex-col justify-between h-28 border border-error/20 cursor-pointer hover:border-error/50 hover:bg-white/5 transition-all"
        >
          <div className="flex justify-between items-start">
            <Clock className="w-5 h-5 text-error animate-pulse" />
            <span className="text-xs font-semibold text-on-surface-variant tracking-wider uppercase">Next Exam</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-error">
              {timeLeft.overdue ? "0" : timeLeft.days}
            </span>
            <span className="text-xs font-bold text-error uppercase tracking-wider">Days</span>
          </div>
        </div>
      </section>

      {/* Weekly Progress & Log Inline */}
      <section className="glass-card rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest">
              Weekly Study Hours
            </h3>
            <p className="text-xs text-on-surface-variant">Click any bar to log or adjust study sessions</p>
          </div>
          <span className="text-[13px] font-bold text-primary px-2.5 py-0.5 rounded-full bg-primary/10">
            Avg {avgWeeklyHours}h
          </span>
        </div>

        {/* Dynamic Study Hours Bars */}
        <div className="h-44 w-full flex items-end justify-between gap-2.5 px-1 relative">
          {studyHours.map((sh, idx) => {
            const maxPercent = 14; // Say, a realistic max of 14 hours
            const barHeightPercent = Math.min((sh.hours / maxPercent) * 90 + 5, 100);
            const isEditing = editingDayIndex === idx;

            return (
              <div 
                key={`${sh.day}-${idx}`} 
                className="flex-1 flex flex-col items-center gap-2 group relative"
              >
                {/* Popover showing hours on hover */}
                <div className="absolute bottom-full mb-1 bg-surface-container border border-white/10 text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 whitespace-nowrap">
                  {sh.hours} hours
                </div>

                {/* Edit inline trigger */}
                <button
                  onClick={() => {
                    setEditingDayIndex(idx);
                    setEditingHoursVal(sh.hours.toString());
                  }}
                  aria-label={`Edit study hours for ${sh.day}`}
                  className="w-full relative h-36 flex items-end justify-center rounded-lg overflow-hidden group/bar"
                >
                  <div className="absolute inset-0 bg-white/5 opacity-40 group-hover/bar:bg-white/10 transition-colors rounded-lg" />
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${barHeightPercent}%` }}
                    transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                    className={`w-full rounded-t-lg relative z-10 ${
                      sh.hours > 0 ? 'bg-gradient-to-t from-primary/40 to-primary/80 orange-glow' : 'bg-transparent'
                    }`} 
                  />
                </button>
                <span className={`text-xs font-bold ${sh.hours > 0 ? 'text-primary' : 'text-on-surface-variant'}`}>
                  {sh.day}
                </span>
              </div>
            );
          })}
        </div>

        {/* Inline hour updater form */}
        <AnimatePresence>
          {editingDayIndex !== null && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 p-4 bg-surface-container rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="text-xs">
                <span className="font-bold text-white">Log Study Session:</span> Changing hours for <span className="text-primary font-bold">{studyHours[editingDayIndex].day}</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
                  value={editingHoursVal}
                  onChange={(e) => setEditingHoursVal(e.target.value)}
                  className="w-20 bg-surface border border-white/10 rounded-lg py-1 px-2.5 text-sm text-center text-white focus:outline-none focus:border-primary font-mono"
                  placeholder="Hrs"
                  autoFocus
                />
                <button
                  onClick={() => saveHours(editingDayIndex)}
                  className="bg-primary text-on-primary text-xs font-bold px-4 py-1.5 rounded-lg active:scale-95 transition-transform cursor-pointer"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingDayIndex(null)}
                  className="bg-white/10 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-white/15 transition-all text-center"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Real-time Upcoming Exam Countdown */}
      {nextExam && (
        <section className="glass-card rounded-2xl p-6 border border-primary/20 relative overflow-hidden pr-4">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center gap-3.5 mb-5 relative z-10">
            <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide text-white uppercase">{nextExam.subject} Exam</h3>
              <p className="text-xs font-medium text-on-surface-variant flex items-center gap-1 mt-0.5">
                <span>{nextExam.location}</span>
                <span>•</span>
                <span>
                  {new Date(nextExam.dateTime).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center relative z-10 font-mono">
            <div className="p-2 bg-white/5 rounded-xl border border-white/[0.03]">
              <div className="font-bold text-xl text-white">{timeLeft.days.toString().padStart(2, '0')}</div>
              <div className="text-[9px] font-bold tracking-widest text-on-surface-variant/80 uppercase mt-0.5">Days</div>
            </div>
            <div className="p-2 bg-white/5 rounded-xl border border-white/[0.03]">
              <div className="font-bold text-xl text-white">{timeLeft.hours.toString().padStart(2, '0')}</div>
              <div className="text-[9px] font-bold tracking-widest text-on-surface-variant/80 uppercase mt-0.5">Hrs</div>
            </div>
            <div className="p-2 bg-white/5 rounded-xl border border-white/[0.03]">
              <div className="font-bold text-xl text-white">{timeLeft.minutes.toString().padStart(2, '0')}</div>
              <div className="text-[9px] font-bold tracking-widest text-on-surface-variant/80 uppercase mt-0.5">Min</div>
            </div>
            <div className="p-2 bg-white/5 rounded-xl border border-white/[0.03]">
              <div className="font-bold text-xl text-primary font-mono">{timeLeft.seconds.toString().padStart(2, '0')}</div>
              <div className="text-[9px] font-bold tracking-widest text-primary/80 uppercase mt-0.5">Sec</div>
            </div>
          </div>
        </section>
      )}

      {/* Today's Tasks */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-xl font-bold tracking-tight text-white font-sans flex items-center gap-2">
            Remaining Tasks
          </h2>
          <button 
            onClick={() => setActiveTab('tasks')} 
            className="text-primary hover:text-primary-container text-xs font-bold tracking-wide uppercase cursor-pointer"
          >
            Manage All
          </button>
        </div>

        {/* Display Tasks */}
        <div className="flex flex-col gap-3">
          {tasks.filter(t => !t.done).slice(0, 4).map((task) => (
            <div 
              key={task.id}
              className="glass-card rounded-xl p-3 flex items-center justify-between group hover:border-white/10 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  aria-label={`Mark task ${task.text} as complete`}
                  className="w-6 h-6 rounded-lg border-2 border-primary/40 flex items-center justify-center hover:bg-primary/10 transition-colors focus:outline-none cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
                <div>
                  <p className="text-sm font-semibold text-white">{task.text}</p>
                  <p className="text-xs font-medium text-on-surface-variant flex items-center gap-1.5 mt-0.5">
                    <span className={`px-1.5 py-0.2 ml-0.2 rounded text-[10px] uppercase font-bold tracking-widest ${
                      task.priority === 'High' ? 'bg-error/10 text-error' :
                      task.priority === 'Medium' ? 'bg-secondary/10 text-secondary' :
                      'bg-white/5 text-on-surface-variant'
                    }`}>
                      {task.priority}
                    </span>
                    <span>•</span>
                    <span className="font-sans text-on-surface-variant">{task.dueText}</span>
                    <span>•</span>
                    <span className="font-sans text-primary/8s bg-primary/10 text-primary border border-primary/10 rounded px-1 text-[10px] font-bold uppercase">{task.category}</span>
                  </p>
                </div>
              </div>

              {/* Task Options Trigger */}
              <div className="relative">
                <button
                  onClick={() => setActiveTaskMenu(activeTaskMenu === task.id ? null : task.id)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-on-surface-variant hover:text-white transition-colors cursor-pointer"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {/* Micro Action Dropdown */}
                <AnimatePresence>
                  {activeTaskMenu === task.id && (
                    <>
                      <div 
                        className="fixed inset-0 z-20" 
                        onClick={() => setActiveTaskMenu(null)} 
                      />
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                        className="absolute right-0 top-full mt-1 w-40 bg-surface-container border border-white/10 rounded-xl shadow-2xl z-30 overflow-hidden"
                      >
                        <button
                          onClick={() => cyclePriority(task.id)}
                          className="w-full text-left px-3 py-2 text-xs text-white hover:bg-white/5 flex items-center gap-2"
                        >
                          <Sliders className="w-3.5 h-3.5 text-primary" />
                          <span>Cycle Priority</span>
                        </button>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="w-full text-left px-3 py-2 text-xs text-error hover:bg-error/10 flex items-center gap-2 border-t border-white/5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Task</span>
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}

          {tasks.filter(t => !t.done).length === 0 && (
            <div className="glass-card rounded-xl p-8 text-center text-on-surface-variant font-medium text-sm">
              All caught up! Tap the FAB (+) to add a goal.
            </div>
          )}
        </div>
      </section>

      {/* Completed Tasks section header if any exist */}
      {tasks.filter(t => t.done).length > 0 && (
        <section className="space-y-3">
          <h3 className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest pl-1">
            Recently Completed ({tasks.filter(t => t.done).length})
          </h3>
          <div className="flex flex-col gap-2 opacity-60">
            {tasks.filter(t => t.done).slice(0, 2).map((task) => (
              <div 
                key={task.id}
                className="glass-card rounded-xl p-3 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleTask(task.id)}
                    aria-label={`Mark task ${task.text} as incomplete`}
                    className="w-6 h-6 rounded-lg border-2 border-primary/20 bg-primary/10 flex items-center justify-center focus:outline-none cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5 text-primary" />
                  </button>
                  <div>
                    <p className="text-sm font-semibold text-white/50 line-through">{task.text}</p>
                    <p className="text-[11px] font-medium text-on-surface-variant/40 mt-0.5">Completed</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  aria-label="Delete completed task"
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-on-surface-variant/40 hover:text-error transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
