import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, Plus, Trash2, Award, Flame, CalendarCheck, Sparkles, HelpCircle 
} from 'lucide-react';
import { Habit } from '../types';

interface HabitsViewProps {
  habits: Habit[];
  setHabits: (h: Habit[]) => void;
}

export default function HabitsView({ habits, setHabits }: HabitsViewProps) {
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState('Study');
  const [showAddForm, setShowAddForm] = useState(false);

  const weekdays = [
    { key: 'M', label: 'Mon' },
    { key: 'T', label: 'Tue' },
    { key: 'W', label: 'Wed' },
    { key: 'Th', label: 'Thu' },
    { key: 'F', label: 'Fri' },
    { key: 'S', label: 'Sat' },
    { key: 'Su', label: 'Sun' }
  ];

  // Recalculate streak based on selected days in sequential order
  const calculateStreak = (history: { [key: string]: boolean }): number => {
    let streak = 0;
    const weekKeys = ['M', 'T', 'W', 'Th', 'F', 'S', 'Su'];
    // Let's count backwards from the current day or sequentially for simplicity
    for (let i = 0; i < weekKeys.length; i++) {
      if (history[weekKeys[i]]) {
        streak++;
      } else {
        // If they missed a day, streak is broken but let's count consecutive completed series
        // streak = 0; // standard strict streak
      }
    }
    return streak;
  };

  // Toggle daily status
  const toggleDay = (habitId: string, dayKey: string) => {
    const updated = habits.map(h => {
      if (h.id === habitId) {
        const nextHistory = { ...h.history, [dayKey]: !h.history[dayKey] };
        return {
          ...h,
          history: nextHistory,
          streak: calculateStreak(nextHistory)
        };
      }
      return h;
    });
    setHabits(updated);
  };

  // Create Habit
  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;

    const newHabit: Habit = {
      id: Math.random().toString(36).substring(2, 9),
      name: newHabitName.trim(),
      category: newHabitCategory,
      history: {
        'M': false, 'T': false, 'W': false, 'Th': false, 'F': false, 'S': false, 'Su': false
      },
      streak: 0
    };

    setHabits([...habits, newHabit]);
    setNewHabitName('');
    setShowAddForm(false);
  };

  // Delete Habit
  const deleteHabit = (habitId: string) => {
    setHabits(habits.filter(h => h.id !== habitId));
  };

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Description Header */}
      <section className="glass-card rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">Consistency Tracker</h1>
          <p className="text-xs text-on-surface-variant font-medium">Build incremental, high-compounding habits that strengthen study discipline.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover:bg-primary-container text-on-primary text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 active:scale-95 transition-transform cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Define New Ritual</span>
        </button>
      </section>

      {/* Add Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form 
            onSubmit={handleCreateHabit}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card rounded-2xl p-5 border border-primary/20 space-y-4 overflow-hidden"
          >
            <div className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-primary" />
              <span>Configure Ritual Routine</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="habitNameInput" className="text-xs font-semibold text-white">Ritual Name</label>
                <input
                  id="habitNameInput"
                  type="text"
                  required
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="e.g. Read 1 scholarly paper, Drink 2L water"
                  className="w-full bg-surface-container-high border border-white/10 rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-primary placeholder-on-surface-variant/40"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="habitCatSelect" className="text-xs font-semibold text-white">Focus Track</label>
                <select
                  id="habitCatSelect"
                  value={newHabitCategory}
                  onChange={(e) => setNewHabitCategory(e.target.value)}
                  className="w-full bg-surface-container-high border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-primary"
                >
                  <option value="Study" className="bg-surface-container-highest">Study & Code</option>
                  <option value="Wellness" className="bg-surface-container-highest">Body & Health</option>
                  <option value="Mind" className="bg-surface-container-highest">Mindfulness & Rest</option>
                  <option value="Finances" className="bg-surface-container-highest">Financial Discipline</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2 border-t border-white/5">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="bg-white/5 hover:bg-white/10 text-white text-xs font-medium px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-primary hover:bg-primary-container text-on-primary text-xs font-bold px-5 py-2 rounded-xl active:scale-95 transition-transform cursor-pointer"
              >
                Activate Ritual
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Habit Lists */}
      <section className="space-y-4">
        {habits.map((habit) => (
          <div 
            key={habit.id}
            className="glass-card rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-white/5 hover:border-white/10 transition-all"
          >
            {/* Habit Meta block */}
            <div className="flex items-start justify-between md:max-w-xs md:w-full">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-widest bg-primary/10 text-primary">
                    {habit.category}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white tracking-wide">{habit.name}</h3>
              </div>
              
              {/* Short stats badge */}
              <div className="flex items-center gap-1.5 p-1 px-2.5 bg-primary/10 text-primary border border-primary/10 rounded-full h-fit md:hidden">
                <Flame className="w-3.5 h-3.5 animate-bounce" />
                <span className="text-xs font-bold">{habit.streak}d</span>
              </div>
            </div>

            {/* Weekdays completion circles */}
            <div className="grid grid-cols-7 gap-2 max-w-sm w-full">
              {weekdays.map((day) => {
                const isCompleted = habit.history[day.key];

                return (
                  <button
                    key={day.key}
                    onClick={() => toggleDay(habit.id, day.key)}
                    className="flex flex-col items-center gap-1.5 focus:outline-none cursor-pointer"
                  >
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">{day.label}</span>
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
                      isCompleted 
                        ? 'bg-gradient-to-br from-primary/10 to-primary/30 border-primary shadow-[0_0_15px_rgba(78,222,163,0.15)] text-primary' 
                        : 'border-white/10 hover:border-white/20 hover:bg-white/5 text-transparent'
                    }`}>
                      <Check className="w-4 h-4" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Streak & Delete triggers */}
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-1.5 p-1 px-3 bg-primary/10 text-primary border border-primary/10 rounded-xl">
                <Flame className="w-4 h-4" />
                <span className="text-sm font-bold tracking-tight">{habit.streak} day streak</span>
              </div>
              <button
                onClick={() => deleteHabit(habit.id)}
                aria-label={`Abandon ritual ${habit.name}`}
                className="w-9 h-9 bg-white/5 hover:bg-error/15 border border-white/5 hover:border-error/20 rounded-xl flex items-center justify-center text-on-surface-variant hover:text-error transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile delete helper */}
            <div className="flex md:hidden items-center justify-end border-t border-white/[0.03] pt-3 mt-1">
              <button
                onClick={() => deleteHabit(habit.id)}
                className="text-xs font-bold text-error flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Abandon Ritual</span>
              </button>
            </div>
          </div>
        ))}

        {habits.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center text-on-surface-variant font-semibold">
            No active rituals defined. Habit formation creates high GPA scores!
          </div>
        )}
      </section>

      {/* Philosophy section card */}
      <section className="glass-card rounded-2xl p-5 bg-gradient-to-r from-primary/5 to-transparent border border-primary/10 flex items-start gap-4">
        <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-bold text-white mb-1">Elite Micro-dosing</h4>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            By building simple study loops (like 1 Calculus workout per morning) rather than irregular marathon runs, you wire the fronto-striatal pathways for compounding intellectual resistance. Track everyday progress to protect your streak.
          </p>
        </div>
      </section>
    </div>
  );
}
