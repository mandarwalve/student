import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Grid2X2, CheckSquare, Sparkles, User, Plus, X, Bell, Menu, HelpCircle, Info
} from 'lucide-react';

import ShaderBackground from './components/ShaderBackground';
import DashboardView from './components/DashboardView';
import TasksView from './components/TasksView';
import HabitsView from './components/HabitsView';
import ProfileView from './components/ProfileView';

import { Task, Habit, Exam, ExpenseItem, AttendanceSubject, WeeklyStudyHours } from './types';
import { themes } from './themes';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tasks' | 'habits' | 'profile'>('dashboard');
  const [showGlobalAddModal, setShowGlobalAddModal] = useState(false);
  const [showSidebarMessage, setShowSidebarMessage] = useState(false);

  // Theme support
  const [currentThemeId, setCurrentThemeId] = useState<string>(() => {
    return localStorage.getItem('current_theme_id') || 'sunset-ember';
  });

  const activeTheme = themes.find(t => t.id === currentThemeId) || themes[0];

  useEffect(() => {
    localStorage.setItem('current_theme_id', currentThemeId);
  }, [currentThemeId]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', activeTheme.primary);
    root.style.setProperty('--color-primary-container', activeTheme.primaryContainer);
    root.style.setProperty('--color-surface', activeTheme.surface);
    root.style.setProperty('--color-surface-container', activeTheme.surfaceContainer);
    root.style.setProperty('--color-surface-container-high', activeTheme.surfaceContainerHigh);
    root.style.setProperty('--color-surface-container-low', activeTheme.surfaceContainerLow);
    root.style.setProperty('--color-surface-tint', activeTheme.primary);
    
    // Custom dynamic theme glow
    if (activeTheme.id === 'sunset-ember') {
      root.style.setProperty('--glow-color', 'rgba(249, 115, 22, 0.16)');
    } else if (activeTheme.id === 'cyber-midnight') {
      root.style.setProperty('--glow-color', 'rgba(6, 182, 212, 0.20)');
    } else if (activeTheme.id === 'emerald-forest') {
      root.style.setProperty('--glow-color', 'rgba(16, 185, 129, 0.20)');
    } else if (activeTheme.id === 'fuchsia-vapor') {
      root.style.setProperty('--glow-color', 'rgba(236, 72, 153, 0.20)');
    } else if (activeTheme.id === 'amethyst-dusk') {
      root.style.setProperty('--glow-color', 'rgba(168, 85, 247, 0.20)');
    }
  }, [activeTheme]);
  
  // App states initialized with exact replica data from screenshot or localStorage persistence
  const [profileName, setProfileName] = useState<string>(() => {
    const val = localStorage.getItem('profileName');
    if (!val || val === 'Alex') {
      localStorage.setItem('profileName', 'Mandar');
      return 'Mandar';
    }
    return val;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('student_tasks');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', text: 'Submit Logic Pro Final', done: false, priority: 'High', category: 'Academic', dueText: 'Due in 2h' },
      { id: '2', text: 'Review Lecture Notes', done: true, priority: 'Low', category: 'Academic', dueText: 'Completed' },
      { id: '3', text: 'Gym Session', done: false, priority: 'Medium', category: 'Health', dueText: 'Health • 5:00 PM' },
      { id: '4', text: 'Register for fall term classes', done: true, priority: 'High', category: 'Personal', dueText: 'Completed' },
      { id: '5', text: 'Clean dorm desk', done: true, priority: 'Low', category: 'Personal', dueText: 'Completed' },
      { id: '6', text: 'Email professor about extension', done: true, priority: 'High', category: 'Academic', dueText: 'Completed' },
      { id: '7', text: 'Read Chapter 5 Calculus', done: false, priority: 'Medium', category: 'Academic', dueText: 'Tomorrow' },
      { id: '8', text: 'Calculus problem set 3', done: false, priority: 'High', category: 'Academic', dueText: 'Friday' },
      { id: '9', text: 'Buy grocery staples', done: false, priority: 'Low', category: 'Expenses', dueText: 'Today' },
      { id: '10', text: 'Prep outfit for internship interview', done: false, priority: 'Medium', category: 'Personal', dueText: 'This week' },
      { id: '11', text: 'Finish slide deck for marketing presentation', done: false, priority: 'High', category: 'Academic', dueText: 'Due in 3d' },
      { id: '12', text: 'Cancel unused trial membership', done: false, priority: 'Low', category: 'Expenses', dueText: 'By Saturday' }
    ];
  });

  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('student_habits');
    if (saved) return JSON.parse(saved);
    return [
      { 
        id: '1', 
        name: 'Study for 3 hours', 
        category: 'Study', 
        history: { 'M': true, 'T': true, 'W': true, 'Th': false, 'F': false, 'S': false, 'Su': false }, 
        streak: 3 
      },
      { 
        id: '2', 
        name: 'Morning Hydration', 
        category: 'Wellness', 
        history: { 'M': true, 'T': true, 'W': true, 'Th': true, 'F': false, 'S': false, 'Su': false },
        streak: 4 
      },
      { 
        id: '3', 
        name: 'Sleep 8 hours', 
        category: 'Mind', 
        history: { 'M': true, 'T': false, 'W': true, 'Th': false, 'F': false, 'S': false, 'Su': false }, 
        streak: 1 
      }
    ];
  });

  // Calculate dynamic target date 5 days and 14 hours into the future, so countdown matches screenshot perfectly!
  const [exams, setExams] = useState<Exam[]>(() => {
    const saved = localStorage.getItem('student_exams');
    if (saved) return JSON.parse(saved);
    const targetTime = Date.now() + (5 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000) + (22 * 60 * 1000) + (14 * 1000);
    return [
      { id: '1', subject: 'Advanced Calculus', location: 'Hall 4 • 10:00 AM', dateTime: new Date(targetTime).toISOString() }
    ];
  });

  const [expenses, setExpenses] = useState<ExpenseItem[]>(() => {
    const saved = localStorage.getItem('student_expenses');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', title: 'Textbook purchase', amount: 85, category: 'Academic', date: '2026-06-01' },
      { id: '2', title: 'Cafe double shot mocha', amount: 15, category: 'Food', date: '2026-06-03' },
      { id: '3', title: 'Transit card reload', amount: 20, category: 'Transport', date: '2026-06-04' }
    ];
  });

  const [attendance, setAttendance] = useState<AttendanceSubject[]>(() => {
    const saved = localStorage.getItem('student_attendance');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', name: 'Advanced Calculus', attended: 15, total: 17 },
      { id: '2', name: 'Logic Synth Audio', attended: 11, total: 12 },
      { id: '3', name: 'Academic Writing', attended: 11, total: 13 }
    ];
  });

  const [studyHours, setStudyHours] = useState<WeeklyStudyHours[]>(() => {
    const saved = localStorage.getItem('student_studyhours');
    if (saved) return JSON.parse(saved);
    return [
      { day: 'M', hours: 5.8 },
      { day: 'T', hours: 7.2 },
      { day: 'W', hours: 11.5 },
      { day: 'T', hours: 8.0 },
      { day: 'F', hours: 5.2 },
      { day: 'S', hours: 4.5 },
      { day: 'S', hours: 2.6 }
    ];
  });

  // State synchronization with localStorage
  useEffect(() => {
    localStorage.setItem('profileName', profileName);
  }, [profileName]);

  useEffect(() => {
    localStorage.setItem('student_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('student_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('student_exams', JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem('student_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('student_attendance', JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem('student_studyhours', JSON.stringify(studyHours));
  }, [studyHours]);


  // Global modal variables
  const [modalText, setModalText] = useState('');
  const [modalPriority, setModalPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [modalCategory, setModalCategory] = useState('Academic');
  const [modalDueText, setModalDueText] = useState('Today');

  const handleGlobalAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalText.trim()) return;

    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      text: modalText.trim(),
      done: false,
      priority: modalPriority,
      category: modalCategory,
      dueText: modalDueText || 'Today'
    };

    setTasks([newTask, ...tasks]);
    setModalText('');
    setModalDueText('Today');
    setShowGlobalAddModal(false);
    setActiveTab('tasks'); // jump to tasks tab immediately to view added item!
  };

  return (
    <div className="relative min-h-screen text-on-surface bg-surface selection:bg-primary selection:text-on-primary">
      {/* Dynamic Ambient Background shader */}
      <ShaderBackground 
        accent={activeTheme.accentRGB} 
        base1={activeTheme.base1RGB} 
        base2={activeTheme.base2RGB} 
      />

      {/* FIXED TOP NAVIGATION BAR */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-surface/80 backdrop-blur-xl border-b border-white/10 z-50 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowSidebarMessage(!showSidebarMessage)} 
            aria-label="Toggle Navigation Side-drawer"
            className="w-10 h-10 rounded-xl hover:bg-white/5 active:scale-95 transition-all text-primary flex items-center justify-center cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <span 
            onClick={() => setActiveTab('dashboard')} 
            className="text-lg font-bold text-primary font-sans tracking-tight cursor-pointer select-none"
          >
            StudentLife
          </span>
        </div>

        {/* User profile avatar info */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('profile')} 
            aria-label="User profile settings link"
            className="w-9 h-9 rounded-full border border-primary/30 overflow-hidden bg-surface-container flex items-center justify-center cursor-pointer active:scale-90 transition-transform"
          >
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-primary/20 to-primary/1s text-xs font-bold text-primary">
              {profileName.substring(0, 2).toUpperCase()}
            </div>
          </button>
          
          <button 
            aria-label="Notification center trigger"
            onClick={() => alert("Notification center: Welcome to your StudentLife Elite planner! High consistency leads to target GPA results.")}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:text-white hover:bg-white/5 active:scale-95 transition-all cursor-pointer"
          >
            <Bell className="w-4.5 h-4.5" />
          </button>
        </div>
      </header>

      {/* MAIN LAYOUT WRAPPER */}
      <div className="w-full max-w-lg md:max-w-xl lg:max-w-2xl mx-auto pt-20 px-4 pb-28 min-h-screen relative z-10">
        
        {/* Navigation Sidebar/Drawer Mock message */}
        <AnimatePresence>
          {showSidebarMessage && (
            <>
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setShowSidebarMessage(false)} />
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="fixed top-0 bottom-0 left-0 w-72 bg-surface-container-high border-r border-white/10 z-50 p-6 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-4 border-b border-white/5">
                    <span className="text-base font-bold text-primary font-sans">Quick Menu</span>
                    <button onClick={() => setShowSidebarMessage(false)} aria-label="Close menu" className="text-on-surface-variant hover:text-white cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <button 
                      onClick={() => { setActiveTab('dashboard'); setShowSidebarMessage(false); }} 
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-all ${
                        activeTab === 'dashboard' ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Grid2X2 className="w-4.5 h-4.5" />
                      <span>Dashboard View</span>
                    </button>

                    <button 
                      onClick={() => { setActiveTab('tasks'); setShowSidebarMessage(false); }} 
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-all ${
                        activeTab === 'tasks' ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <CheckSquare className="w-4.5 h-4.5" />
                      <span>Milestones & Goals</span>
                    </button>

                    <button 
                      onClick={() => { setActiveTab('habits'); setShowSidebarMessage(false); }} 
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-all ${
                        activeTab === 'habits' ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <Sparkles className="w-4.5 h-4.5" />
                      <span>Habit Rituals</span>
                    </button>

                    <button 
                      onClick={() => { setActiveTab('profile'); setShowSidebarMessage(false); }} 
                      className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-all ${
                        activeTab === 'profile' ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <User className="w-4.5 h-4.5" />
                      <span>Academic Credentials</span>
                    </button>
                  </div>

                  {/* Theme Selector Widget */}
                  <div className="pt-4 border-t border-white/5 space-y-2.5">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block">Visual Identity Theme</span>
                    <div className="grid grid-cols-5 gap-2">
                      {themes.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setCurrentThemeId(t.id)}
                          title={t.name}
                          aria-label={`Switch theme to ${t.name}`}
                          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                            currentThemeId === t.id ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface scale-110' : 'hover:scale-105 opacity-80'
                          }`}
                          style={{ backgroundColor: t.accentHex === '#ec489pink' ? '#ec4899' : t.primary }}
                        >
                          {currentThemeId === t.id && (
                            <div className="w-2 h-2 rounded-full bg-white shadow-sm" />
                          )}
                        </button>
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold text-primary block mt-1 font-mono">{activeTheme.name}</span>
                  </div>
                </div>

                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-primary font-bold">
                    <Info className="w-3.5 h-3.5" />
                    <span>Academic Elite</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant leading-relaxed">
                    StudentLife coordinates physical wellness, budgeting registers, and Letter Grade metrics to secure optimal post-grad admissions.
                  </p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* ACTIVE VIEWPORT PORT */}
        <main className="relative">
          {activeTab === 'dashboard' && (
            <DashboardView 
              tasks={tasks}
              setTasks={setTasks}
              habits={habits}
              setHabits={setHabits}
              exams={exams}
              setExams={setExams}
              expenses={expenses}
              setExpenses={setExpenses}
              attendance={attendance}
              setAttendance={setAttendance}
              studyHours={studyHours}
              setStudyHours={setStudyHours}
              profileName={profileName}
              setActiveTab={setActiveTab}
              onAddTaskClick={() => setShowGlobalAddModal(true)}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksView 
              tasks={tasks}
              setTasks={setTasks}
            />
          )}

          {activeTab === 'habits' && (
            <HabitsView 
              habits={habits}
              setHabits={setHabits}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView 
              profileName={profileName}
              setProfileName={setProfileName}
              attendance={attendance}
              setAttendance={setAttendance}
              expenses={expenses}
              setExpenses={setExpenses}
              exams={exams}
              setExams={setExams}
              currentThemeId={currentThemeId}
              setCurrentThemeId={setCurrentThemeId}
            />
          )}
        </main>
      </div>

      {/* FLOATING ACTION BUTTON (FAB) */}
      <button 
        onClick={() => setShowGlobalAddModal(true)}
        aria-label="Create Task Quick shortcut"
        className="fixed bottom-24 right-5 w-14 h-14 bg-primary text-on-primary rounded-none border-2 border-orange-600 shadow-2xl z-50 flex items-center justify-center orange-glow active:scale-90 hover:scale-105 transition-all cursor-pointer"
      >
        <Plus className="w-6 h-6 animate-pulse" />
      </button>

      {/* FIXED BOTTOM NAVIGATION TAB BAR */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-surface/80 backdrop-blur-xl border-t border-white/10 flex justify-around items-center z-40 px-4">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center w-20 py-2.5 transition-all text-center focus:outline-none cursor-pointer ${
            activeTab === 'dashboard' ? 'text-primary font-bold scale-105' : 'text-on-surface-variant/60 hover:text-white'
          }`}
        >
          <Grid2X2 className="w-5 h-5 mb-1" />
          <span className="text-[10px] uppercase font-bold tracking-wider">Dashboard</span>
        </button>

        <button 
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center justify-center w-20 py-2.5 transition-all text-center focus:outline-none cursor-pointer ${
            activeTab === 'tasks' ? 'text-primary font-bold scale-105' : 'text-on-surface-variant/60 hover:text-white'
          }`}
        >
          <CheckSquare className="w-5 h-5 mb-1" />
          <span className="text-[10px] uppercase font-bold tracking-wider">Tasks</span>
        </button>

        <button 
          onClick={() => setActiveTab('habits')}
          className={`flex flex-col items-center justify-center w-20 py-2.5 transition-all text-center focus:outline-none cursor-pointer ${
            activeTab === 'habits' ? 'text-primary font-bold scale-105' : 'text-on-surface-variant/60 hover:text-white'
          }`}
        >
          <Sparkles className="w-5 h-5 mb-1" />
          <span className="text-[10px] uppercase font-bold tracking-wider">Habits</span>
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center w-20 py-2.5 transition-all text-center focus:outline-none cursor-pointer ${
            activeTab === 'profile' ? 'text-primary font-bold scale-105' : 'text-on-surface-variant/60 hover:text-white'
          }`}
        >
          <User className="w-5 h-5 mb-1" />
          <span className="text-[10px] uppercase font-bold tracking-wider">Profile</span>
        </button>
      </nav>

      {/* DYNAMIC GLOBAL ADD TASK DIAGNOSTIC OVERLAY */}
      <AnimatePresence>
        {showGlobalAddModal && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-50"
              onClick={() => setShowGlobalAddModal(false)}
            />

            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 bottom-24 top-auto max-w-md mx-auto bg-surface-container border border-white/10 rounded-2xl shadow-2xl p-6 z-50 space-y-4 overflow-hidden text-left"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-primary" />
                  <span>Quick Schedule Goal</span>
                </h3>
                <button 
                  onClick={() => setShowGlobalAddModal(false)} 
                  aria-label="Dismiss quick add task modal"
                  className="text-on-surface-variant hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleGlobalAddTask} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="taskGlobalInput" className="text-xs font-semibold text-white">Task Description</label>
                  <input
                    id="taskGlobalInput"
                    type="text"
                    required
                    value={modalText}
                    onChange={(e) => setModalText(e.target.value)}
                    placeholder="e.g. Schedule advanced statistics sync session"
                    className="w-full bg-surface border border-white/5 rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label htmlFor="taskGlobalPrioSelect" className="text-xs font-semibold text-white">Priority</label>
                    <select
                      id="taskGlobalPrioSelect"
                      value={modalPriority}
                      onChange={(e) => setModalPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                      className="w-full bg-surface border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                    >
                      <option value="High" className="bg-surface-container text-error">High</option>
                      <option value="Medium" className="bg-surface-container text-secondary">Medium</option>
                      <option value="Low" className="bg-surface-container text-on-surface-variant">Low</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="taskGlobalCatSelect" className="text-xs font-semibold text-white">Category</label>
                    <select
                      id="taskGlobalCatSelect"
                      value={modalCategory}
                      onChange={(e) => setModalCategory(e.target.value)}
                      className="w-full bg-surface border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                    >
                      <option value="Academic" className="bg-surface-container">Academic</option>
                      <option value="Personal" className="bg-surface-container">Personal</option>
                      <option value="Health" className="bg-surface-container">Health</option>
                      <option value="Expenses" className="bg-surface-container">Expenses</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="taskGlobalDueInput" className="text-xs font-semibold text-white">Due Text</label>
                  <input
                    id="taskGlobalDueInput"
                    type="text"
                    value={modalDueText}
                    onChange={(e) => setModalDueText(e.target.value)}
                    placeholder="e.g. Due in 3h, Today, Tomorrow"
                    className="w-full bg-surface border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-2 rounded-xl text-xs active:scale-95 transition-transform mt-2 cursor-pointer"
                >
                  Create Objective Milestone
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
