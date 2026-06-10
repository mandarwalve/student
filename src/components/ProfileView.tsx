import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, BookOpen, Plus, Trash2, Award, Percent, DollarSign, Barcode, Check,
  Camera, Zap, Settings, HelpCircle, RefreshCw, Palette
} from 'lucide-react';
import { AttendanceSubject, ExpenseItem, Exam } from '../types';
import { themes } from '../themes';

interface ProfileViewProps {
  profileName: string;
  setProfileName: (name: string) => void;
  attendance: AttendanceSubject[];
  setAttendance: (a: AttendanceSubject[]) => void;
  expenses: ExpenseItem[];
  setExpenses: (ex: ExpenseItem[]) => void;
  exams: Exam[];
  setExams: (ex: Exam[]) => void;
  currentThemeId: string;
  setCurrentThemeId: (themeId: string) => void;
}

interface GPACourse {
  id: string;
  code: string;
  credits: number;
  grade: string; // 'A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'
}

export default function ProfileView({
  profileName,
  setProfileName,
  attendance,
  setAttendance,
  expenses,
  setExpenses,
  exams,
  setExams,
  currentThemeId,
  setCurrentThemeId
}: ProfileViewProps) {
  // Local profile states
  const [university, setUniversity] = useState('Massachusetts Institute of Technology');
  const [major, setMajor] = useState('Computer Science & Quantum Applied Logic');
  const [studentId, setStudentId] = useState('MIT-86877894');
  const [targetGpa, setTargetGpa] = useState('4.00');

  // GPA Course Calculator states
  const [courses, setCourses] = useState<GPACourse[]>([
    { id: '1', code: 'Calculus 18.01', credits: 4, grade: 'A' },
    { id: '2', code: 'Intro to AI 6.034', credits: 4, grade: 'A' },
    { id: '3', code: 'Logic Synth 6.120', credits: 3, grade: 'B+' },
    { id: '4', code: 'Comm & Rhetoric 21W', credits: 3, grade: 'A' }
  ]);

  const [newCourseCode, setNewCourseCode] = useState('');
  const [newCourseCredits, setNewCourseCredits] = useState(4);
  const [newCourseGrade, setNewCourseGrade] = useState('A');

  // Add Attendance Subject States
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectAttended, setNewSubjectAttended] = useState(1);
  const [newSubjectTotal, setNewSubjectTotal] = useState(1);

  // Add Expense States
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [newExpenseTitle, setNewExpenseTitle] = useState('');
  const [newExpenseAmount, setNewExpenseAmount] = useState<number>(10);
  const [newExpenseCategory, setNewExpenseCategory] = useState('Academic');

  // Add Exam States
  const [showAddExam, setShowAddExam] = useState(false);
  const [newExamSubject, setNewExamSubject] = useState('');
  const [newExamLocation, setNewExamLocation] = useState('Room 101');
  const [newExamDate, setNewExamDate] = useState('');

  // Grade point mapping
  const gradePoints: { [key: string]: number } = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D': 1.0, 'F': 0.0
  };

  // GPA calculation
  const calculateGPA = () => {
    let totalPoints = 0;
    let totalCredits = 0;
    courses.forEach(c => {
      const pts = gradePoints[c.grade] || 4.0;
      totalPoints += pts * c.credits;
      totalCredits += c.credits;
    });
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  };

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseCode.trim()) return;

    const newC: GPACourse = {
      id: Math.random().toString(36).substring(2, 9),
      code: newCourseCode.trim(),
      credits: Number(newCourseCredits),
      grade: newCourseGrade
    };

    setCourses([...courses, newC]);
    setNewCourseCode('');
  };

  const deleteCourse = (id: string) => {
    setCourses(courses.filter(c => c.id !== id));
  };

  // Attendance Register helpers
  const updateAttendance = (id: string, action: 'incAtt' | 'decAtt' | 'incTot' | 'decTot') => {
    const updated = attendance.map(item => {
      if (item.id === id) {
        let attended = item.attended;
        let total = item.total;

        if (action === 'incAtt') {
          attended += 1;
          if (attended > total) total = attended; // total cannot be lower than attended
        } else if (action === 'decAtt') {
          attended = Math.max(0, attended - 1);
        } else if (action === 'incTot') {
          total += 1;
        } else if (action === 'decTot') {
          total = Math.max(0, total - 1);
          if (attended > total) attended = total; // attended cannot be higher than total
        }

        return { ...item, attended, total };
      }
      return item;
    });
    setAttendance(updated);
  };

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubjectName.trim()) return;

    const newSub: AttendanceSubject = {
      id: Math.random().toString(36).substring(2, 9),
      name: newSubjectName.trim(),
      attended: Number(newSubjectAttended),
      total: Number(newSubjectTotal)
    };

    setAttendance([...attendance, newSub]);
    setNewSubjectName('');
    setShowAddSubject(false);
  };

  const deleteSubject = (id: string) => {
    setAttendance(attendance.filter(a => a.id !== id));
  };

  // Expense helpers
  const handleAddExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpenseTitle.trim() || newExpenseAmount <= 0) return;

    const newEx: ExpenseItem = {
      id: Math.random().toString(36).substring(2, 9),
      title: newExpenseTitle.trim(),
      amount: Number(newExpenseAmount),
      category: newExpenseCategory,
      date: new Date().toISOString().split('T')[0]
    };

    setExpenses([...expenses, newEx]);
    setNewExpenseTitle('');
    setNewExpenseAmount(10);
    setShowAddExpense(false);
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(ex => ex.id !== id));
  };

  // Exam helpers
  const handleAddExamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExamSubject.trim() || !newExamDate) return;

    const newEx: Exam = {
      id: Math.random().toString(36).substring(2, 9),
      subject: newExamSubject.trim(),
      location: newExamLocation,
      dateTime: new Date(newExamDate).toISOString()
    };

    setExams([...exams, newEx]);
    setNewExamSubject('');
    setNewExamDate('');
    setShowAddExam(false);
  };

  const deleteExam = (id: string) => {
    setExams(exams.filter(ex => ex.id !== id));
  };

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Dynamic Profile Cover ID Graphic */}
      <section className="glass-card rounded-2xl overflow-hidden border border-white/10 relative p-6">
        <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-br from-primary/10 to-transparent blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
          <div className="relative w-24 h-24 rounded-2xl border-2 border-primary/40 overflow-hidden shrink-0 bg-surface shadow-2xl flex items-center justify-center group cursor-pointer">
            {/* Display profile avatar generated image */}
            <img 
              src="/src/assets/images/student_avatar_1781078918870.png" 
              alt="Mandar Academic Profile Avatar" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="space-y-2 text-center md:text-left w-full">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                aria-label="Edit Profile Name"
                className="text-2xl font-bold font-sans text-white bg-transparent border-b border-dashed border-white/20 focus:outline-none focus:border-primary text-center md:text-left"
              />
              <span className="text-xs font-bold bg-primary/10 border border-primary/25 rounded-full text-primary px-3 py-0.5 mx-auto md:mx-0 w-fit">
                GPA Goal: {targetGpa}
              </span>
            </div>
            
            <p className="text-xs text-on-surface-variant font-medium font-mono">{major}</p>
            <p className="text-[10px] text-on-surface-variant/70 font-sans tracking-wide">{university}</p>
          </div>
        </div>

        {/* Tactical Student Badge Details */}
        <div className="mt-6 border-t border-white/5 pt-4 flex flex-wrap gap-4 justify-between items-center text-xs font-mono">
          <div className="flex items-center gap-1 text-on-surface-variant/80">
            <Barcode className="w-4 h-4 text-primary" />
            <span>ID: {studentId}</span>
          </div>
          <div className="text-on-surface-variant/50 text-[10px]">VERIFIED CREDENTIAL</div>
        </div>
      </section>

      {/* Dynamic Visual Theme Customizer Section */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Palette className="w-4 h-4 text-primary" />
            <span>Visual Theme Customizer</span>
          </h2>
          <p className="text-xs text-on-surface-variant">Tap to swap dynamic layout palettes and watch WebGL ambient background coordinates react instantly</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {themes.map((theme) => {
            const isActive = theme.id === currentThemeId;
            return (
              <button
                key={theme.id}
                onClick={() => setCurrentThemeId(theme.id)}
                className={`p-3.5 rounded-xl text-left border relative transition-all overflow-hidden cursor-pointer group active:scale-[0.98] ${
                  isActive 
                    ? 'border-primary bg-primary/10 shadow-lg' 
                    : 'border-white/5 bg-white/[0.01] hover:border-white/10 hover:bg-white/[0.02]'
                }`}
              >
                {/* Micro accent glow blob */}
                <div 
                  className="absolute -top-10 -right-10 w-20 h-20 blur-2xl opacity-40 rounded-full group-hover:scale-110 transition-transform duration-300" 
                  style={{ backgroundColor: theme.id === 'fuchsia-vapor' ? '#ec4899' : theme.primary }}
                />
                
                <div className="flex items-center gap-2 relative z-10">
                  <div 
                    className="w-3.5 h-3.5 rounded-full border border-white/20" 
                    style={{ backgroundColor: theme.id === 'fuchsia-vapor' ? '#ec4899' : theme.primary }} 
                  />
                  <span className="text-xs font-bold text-white font-sans">{theme.name}</span>
                </div>
                
                <div className="mt-2 text-[10px] text-on-surface-variant font-mono relative z-10 flex items-center gap-1">
                  <span className="px-1.5 py-0.5 bg-white/5 rounded-md text-[9px]">Glow</span>
                  <span>{theme.id === 'fuchsia-vapor' ? '#EC4899' : theme.accentHex.toUpperCase()}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* GPA Tracker Module */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              <span>Target GPA Monitor</span>
            </h2>
            <p className="text-xs text-on-surface-variant">Update and monitor your current course letter points</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-on-surface-variant uppercase font-bold text-letter-tracking">Calculated GPA</div>
            <div className="text-2xl font-bold font-mono text-primary">{calculateGPA()}</div>
          </div>
        </div>

        {/* Course Adding form Inline */}
        <form onSubmit={handleAddCourse} className="flex flex-wrap sm:flex-nowrap gap-2">
          <input
            type="text"
            required
            value={newCourseCode}
            aria-label="Add Course Code"
            onChange={(e) => setNewCourseCode(e.target.value)}
            placeholder="Course Code (e.g. 18.06)"
            className="flex-1 bg-surface border border-white/5 rounded-xl py-1.5 px-3 text-xs text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-primary"
          />
          <select
            id="courseCreditsSelect"
            aria-label="Select Course Credits"
            value={newCourseCredits}
            onChange={(e) => setNewCourseCredits(Number(e.target.value))}
            className="bg-surface border border-white/5 rounded-xl py-1.5 px-2.5 text-xs text-white focus:outline-none"
          >
            <option value="1">1 Credit</option>
            <option value="2">2 Credits</option>
            <option value="3">3 Credits</option>
            <option value="4">4 Credits</option>
            <option value="5">5 Credits</option>
          </select>
          <select
            id="courseGradeSelect"
            aria-label="Select Course Target Grade"
            value={newCourseGrade}
            onChange={(e) => setNewCourseGrade(e.target.value)}
            className="bg-surface border border-white/5 rounded-xl py-1.5 px-2.5 text-xs text-white focus:outline-none"
          >
            {Object.keys(gradePoints).map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <button
            type="submit"
            className="bg-primary hover:bg-primary-container text-on-primary font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </form>

        {/* Simulated Course point details */}
        <div className="space-y-2 border-t border-white/5 pt-3">
          {courses.map(course => (
            <div key={course.id} className="flex items-center justify-between p-2 bg-white/[0.01] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-semibold text-white">{course.code}</span>
                <span className="text-[10px] text-on-surface-variant bg-white/5 rounded px-2">{course.credits} Credits</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-primary font-mono bg-primary/10 rounded px-2 py-0.5">{course.grade}</span>
                <button
                  onClick={() => deleteCourse(course.id)}
                  aria-label={`Remove course ${course.code}`}
                  className="w-7 h-7 hover:bg-error/15 rounded-md flex items-center justify-center text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Attendance Register */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Percent className="w-5 h-5 text-primary" />
              <span>Attendance Master</span>
            </h2>
            <p className="text-xs text-on-surface-variant">Click (+) to record attended lectures and preserve credit eligibility.</p>
          </div>
          <button
            onClick={() => setShowAddSubject(!showAddSubject)}
            className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-semibold py-1 px-3.5 rounded-xl cursor-pointer transition-colors"
          >
            {showAddSubject ? 'Collapse' : 'New Class'}
          </button>
        </div>

        <AnimatePresence>
          {showAddSubject && (
            <motion.form 
              onSubmit={handleAddSubject}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-surface border border-white/5 p-4 rounded-xl space-y-3 overflow-hidden"
            >
              <div className="text-xs font-bold text-white mb-2">Subject Class Register</div>
              <input
                type="text"
                required
                value={newSubjectName}
                aria-label="Add Subject Class Name"
                onChange={(e) => setNewSubjectName(e.target.value)}
                placeholder="Subject Name (e.g. Advanced Calculus)"
                className="w-full bg-surface-container-high border border-white/10 rounded-lg py-1.5 px-3 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-3 mt-2">
                <div>
                  <label htmlFor="attIn" className="block text-[10px] text-on-surface-variant font-semibold">Attended</label>
                  <input
                    id="attIn"
                    type="number"
                    min="0"
                    required
                    value={newSubjectAttended}
                    onChange={(e) => setNewSubjectAttended(Number(e.target.value))}
                    className="w-full bg-surface-container-high border border-white/10 rounded-lg p-1.5 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="totIn" className="block text-[10px] text-on-surface-variant font-semibold">Total Classes</label>
                  <input
                    id="totIn"
                    type="number"
                    min="1"
                    required
                    value={newSubjectTotal}
                    onChange={(e) => setNewSubjectTotal(Number(e.target.value))}
                    className="w-full bg-surface-container-high border border-white/10 rounded-lg p-1.5 text-xs text-white font-mono"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-bold py-1.5 rounded-lg text-xs cursor-pointer"
              >
                Add Subject Class
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="space-y-3">
          {attendance.map(subject => {
            const percentVal = subject.total > 0 ? Math.round((subject.attended / subject.total) * 100) : 0;
            return (
              <div 
                key={subject.id} 
                className="flex flex-col gap-2 p-3 bg-white/[0.01] border border-white/5 rounded-xl hover:border-white/10 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">{subject.name}</div>
                    <div className="text-[10px] text-on-surface-variant font-mono mt-0.5">
                      {subject.attended} of {subject.total} sessions logged - <span className="text-primary font-semibold">{percentVal}%</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteSubject(subject.id)}
                    aria-label={`Remove subject ${subject.name}`}
                    className="w-7 h-7 hover:bg-error/15 rounded-md flex items-center justify-center text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Progress bar visualizer */}
                <div className="w-full bg-white/5 rounded-full h-1.5 relative overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${percentVal >= 80 ? 'bg-primary' : percentVal >= 60 ? 'bg-secondary' : 'bg-error'}`}
                    style={{ width: `${percentVal}%` }}
                  />
                </div>

                {/* Micro addition decrements */}
                <div className="flex justify-end gap-1.5 mt-1 text-[10px] font-mono">
                  <div className="flex items-center gap-1.5 border border-white/5 rounded-lg p-0.5 bg-surface">
                    <span className="text-on-surface-variant/60 px-1 font-sans">Attended:</span>
                    <button 
                      onClick={() => updateAttendance(subject.id, 'decAtt')}
                      className="w-5 h-5 bg-white/5 text-white flex items-center justify-center rounded cursor-pointer"
                    >
                      -
                    </button>
                    <button 
                      onClick={() => updateAttendance(subject.id, 'incAtt')}
                      className="w-5 h-5 bg-primary/20 text-primary flex items-center justify-center rounded cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 border border-white/5 rounded-lg p-0.5 bg-surface">
                    <span className="text-on-surface-variant/60 px-1 font-sans">Total Lectures:</span>
                    <button 
                      onClick={() => updateAttendance(subject.id, 'decTot')}
                      className="w-5 h-5 bg-white/5 text-white flex items-center justify-center rounded cursor-pointer"
                    >
                      -
                    </button>
                    <button 
                      onClick={() => updateAttendance(subject.id, 'incTot')}
                      className="w-5 h-5 bg-primary/20 text-primary flex items-center justify-center rounded cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Expenses Ledger */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <span>Semester Expenditures Ledger</span>
            </h2>
            <p className="text-xs text-on-surface-variant">Balance your book budget, transport cards, and refreshments</p>
          </div>
          <button
            onClick={() => setShowAddExpense(!showAddExpense)}
            className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-semibold py-1 px-3.5 rounded-xl cursor-pointer transition-colors"
          >
            {showAddExpense ? 'Collapse' : 'Log Expense'}
          </button>
        </div>

        <AnimatePresence>
          {showAddExpense && (
            <motion.form 
              onSubmit={handleAddExpenseSubmit}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-surface border border-white/5 p-4 rounded-xl space-y-3 overflow-hidden"
            >
              <div className="text-xs font-bold text-white mb-2">Log New Entry</div>
              <input
                type="text"
                required
                value={newExpenseTitle}
                aria-label="New Expense Title"
                onChange={(e) => setNewExpenseTitle(e.target.value)}
                placeholder="Product/service (e.g. Calculus Textbook)"
                className="w-full bg-surface-container-high border border-white/10 rounded-lg py-1.5 px-3 text-xs text-white"
              />
              <div className="grid grid-cols-2 gap-3 mt-2">
                <div>
                  <label htmlFor="expAmount" className="block text-[10px] text-on-surface-variant font-semibold">Cost ($)</label>
                  <input
                    id="expAmount"
                    type="number"
                    min="0"
                    required
                    value={newExpenseAmount}
                    onChange={(e) => setNewExpenseAmount(Number(e.target.value))}
                    className="w-full bg-surface-container-high border border-white/10 rounded-lg p-1.5 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label htmlFor="expCat" className="block text-[10px] text-on-surface-variant font-semibold">Category</label>
                  <select
                    id="expCat"
                    value={newExpenseCategory}
                    onChange={(e) => setNewExpenseCategory(e.target.value)}
                    className="w-full bg-surface-container-high border border-white/10 rounded-lg p-1.5 text-xs text-white"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-bold py-1.5 rounded-lg text-xs cursor-pointer"
              >
                Log Entry
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          {expenses.map(expense => (
            <div key={expense.id} className="flex items-center justify-between p-2 bg-white/[0.01] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-center gap-2">
                <div className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-white/5 text-on-surface-variant/80">
                  {expense.category}
                </div>
                <div className="text-xs font-semibold text-white">{expense.title}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold font-mono text-white">${expense.amount}</span>
                <button
                  onClick={() => deleteExpense(expense.id)}
                  aria-label={`Remove expense ${expense.title}`}
                  className="w-7 h-7 hover:bg-error/15 rounded-md flex items-center justify-center text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Exam Scheduling Register */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              <span>Upcoming Exam Modules</span>
            </h2>
            <p className="text-xs text-on-surface-variant">Define target exam locations and countdown priorities</p>
          </div>
          <button
            onClick={() => setShowAddExam(!showAddExam)}
            className="bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-semibold py-1 px-3.5 rounded-xl cursor-pointer transition-colors"
          >
            {showAddExam ? 'Collapse' : 'Add Exam'}
          </button>
        </div>

        <AnimatePresence>
          {showAddExam && (
            <motion.form 
              onSubmit={handleAddExamSubmit}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-surface border border-white/5 p-4 rounded-xl space-y-3 overflow-hidden"
            >
              <div className="text-xs font-bold text-white mb-2">Configure Exam Constraints</div>
              <input
                type="text"
                required
                value={newExamSubject}
                aria-label="Add New Exam Subject Name"
                onChange={(e) => setNewExamSubject(e.target.value)}
                placeholder="Subject Name (e.g. Advanced Calculus)"
                className="w-full bg-surface-container-high border border-white/10 rounded-lg py-1.5 px-3 text-xs text-white"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                <div>
                  <label htmlFor="exLoc" className="block text-[10px] text-on-surface-variant font-semibold">Location / Hall</label>
                  <input
                    id="exLoc"
                    type="text"
                    required
                    value={newExamLocation}
                    onChange={(e) => setNewExamLocation(e.target.value)}
                    placeholder="e.g. Hall 4"
                    className="w-full bg-surface-container-high border border-white/10 rounded-lg p-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label htmlFor="exDate" className="block text-[10px] text-on-surface-variant font-semibold">Target Date & Time</label>
                  <input
                    id="exDate"
                    type="datetime-local"
                    required
                    value={newExamDate}
                    onChange={(e) => setNewExamDate(e.target.value)}
                    className="w-full bg-surface-container-high border border-white/10 rounded-lg p-1.5 text-xs text-on-surface cursor-pointer"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-bold py-1.5 rounded-lg text-xs cursor-pointer"
              >
                Schedule Countdown
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          {exams.map(exam => (
            <div key={exam.id} className="flex items-center justify-between p-2 bg-white/[0.01] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-white">{exam.subject}</span>
                <span className="text-[10px] text-on-surface-variant bg-white/5 rounded px-2">{exam.location}</span>
                <span className="text-[10px] font-mono text-primary bg-primary/10 rounded px-2">
                  {new Date(exam.dateTime).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <button
                onClick={() => deleteExam(exam.id)}
                aria-label={`Remove exam details for ${exam.subject}`}
                className="w-7 h-7 hover:bg-error/15 rounded-md flex items-center justify-center text-on-surface-variant hover:text-error transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
