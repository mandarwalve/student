import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, Plus, Trash2, Sliders, Filter, Search, Edit2, 
  Calendar, Flag, Tag, Archive, CheckSquare, ListPlus
} from 'lucide-react';
import { Task } from '../types';

interface TasksViewProps {
  tasks: Task[];
  setTasks: (t: Task[]) => void;
}

export default function TasksView({ tasks, setTasks }: TasksViewProps) {
  const [filterState, setFilterState] = useState<'All' | 'Pending' | 'Completed'>('All');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'due' | 'priority' | 'text'>('priority');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Editing state
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editVal, setEditVal] = useState<string>('');
  const [editPriority, setEditPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [editCategory, setEditCategory] = useState<string>('Academic');
  const [editDue, setEditDue] = useState<string>('');

  // Quick addition states
  const [newText, setNewText] = useState('');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [newCategory, setNewCategory] = useState('Academic');
  const [newDue, setNewDue] = useState('Today');
  const [showAddForm, setShowAddForm] = useState(false);

  // Constants
  const categories = ['Academic', 'Personal', 'Health', 'Expenses', 'Career', 'Social'];
  const priorities: ('High' | 'Medium' | 'Low')[] = ['High', 'Medium', 'Low'];

  // Add Task Function
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newTask: Task = {
      id: Math.random().toString(36).substring(2, 9),
      text: newText.trim(),
      done: false,
      priority: newPriority,
      category: newCategory,
      dueText: newDue || 'Today'
    };

    setTasks([newTask, ...tasks]);
    setNewText('');
    setNewDue('Today');
    setShowAddForm(false);
  };

  // Toggle single task
  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t));
  };

  // Delete task
  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  // Trigger editing inline
  const startEdit = (task: Task) => {
    setEditingTaskId(task.id);
    setEditVal(task.text);
    setEditPriority(task.priority);
    setEditCategory(task.category);
    setEditDue(task.dueText);
  };

  // Save edit
  const saveEdit = (taskId: string) => {
    if (!editVal.trim()) return;
    setTasks(tasks.map(t => t.id === taskId ? {
      ...t,
      text: editVal,
      priority: editPriority,
      category: editCategory,
      dueText: editDue
    } : t));
    setEditingTaskId(null);
  };

  // Quick stats
  const pendingCount = tasks.filter(t => !t.done).length;
  const highPriorityCount = tasks.filter(t => !t.done && t.priority === 'High').length;
  const completedCount = tasks.filter(t => t.done).length;

  // Filter and sort tasks
  const filteredTasks = tasks
    .filter(t => {
      // Done/pending status
      if (filterState === 'Pending') return !t.done;
      if (filterState === 'Completed') return t.done;
      return true;
    })
    .filter(t => {
      // Category filter
      if (filterCategory === 'All') return true;
      return t.category.toLowerCase() === filterCategory.toLowerCase();
    })
    .filter(t => {
      // Search matching
      if (!searchQuery.trim()) return true;
      return t.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
             t.category.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .sort((a, b) => {
      // Sorter
      if (sortBy === 'text') {
        return a.text.localeCompare(b.text);
      }
      if (sortBy === 'priority') {
        const score = { High: 3, Medium: 2, Low: 1 };
        return score[b.priority] - score[a.priority];
      }
      return a.dueText.localeCompare(b.dueText);
    });

  return (
    <div className="space-y-6 pb-20 animate-fade-in">
      {/* Top Banner Widget */}
      <section className="glass-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">Academic & Personal Task Center</h1>
          <p className="text-xs text-on-surface-variant font-medium">Coordinate your semester milestones, group studies, and fitness milestones.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover:bg-primary-container text-on-primary text-xs font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-transform shrink-0 cursor-pointer"
        >
          <ListPlus className="w-4 h-4" />
          <span>{showAddForm ? "Collapse Form" : "Create New Objective"}</span>
        </button>
      </section>

      {/* Mini Stats Row */}
      <section className="grid grid-cols-3 gap-3">
        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-center">
          <div className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Active</div>
          <div className="text-xl font-bold text-white mt-1">{pendingCount}</div>
        </div>
        <div className="bg-error/5 border border-error/15 rounded-xl p-3 text-center">
          <div className="text-xs font-semibold text-error uppercase tracking-wider">High Priority</div>
          <div className="text-xl font-bold text-error mt-1">{highPriorityCount}</div>
        </div>
        <div className="bg-primary/5 border border-primary/15 rounded-xl p-3 text-center">
          <div className="text-xs font-semibold text-primary uppercase tracking-wider">Completed</div>
          <div className="text-xl font-bold text-primary mt-1">{completedCount}</div>
        </div>
      </section>

      {/* Add Task Expandable Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form 
            onSubmit={handleAddTask}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card rounded-2xl p-5 border border-primary/20 space-y-4 overflow-hidden"
          >
            <div className="text-sm font-bold text-white border-b border-white/5 pb-2 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-primary" />
              <span>Define Objective Constraints</span>
            </div>

            <div className="space-y-2">
              <label htmlFor="taskNameInput" className="text-xs font-semibold text-white">What's the goal?</label>
              <input
                id="taskNameInput"
                type="text"
                required
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="e.g. Prep Logic Pro vocal mix presentation"
                className="w-full bg-surface-container-high border border-white/10 rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder-on-surface-variant/40"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="prioSelect" className="text-xs font-semibold text-white">Priority Level</label>
                <select
                  id="prioSelect"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                  className="w-full bg-surface-container-high border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-primary"
                >
                  <option value="High" className="bg-surface-container-highest text-error">High Priority</option>
                  <option value="Medium" className="bg-surface-container-highest text-secondary">Medium Priority</option>
                  <option value="Low" className="bg-surface-container-highest text-on-surface-variant">Low Priority</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="catSelect" className="text-xs font-semibold text-white">Category</label>
                <select
                  id="catSelect"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-surface-container-high border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-primary"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat} className="bg-surface-container-highest">{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dueInput" className="text-xs font-semibold text-white">Due Horizon</label>
                <input
                  id="dueInput"
                  type="text"
                  value={newDue}
                  onChange={(e) => setNewDue(e.target.value)}
                  placeholder="e.g. Due in 2h, Tomorrow"
                  className="w-full bg-surface-container-high border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-primary"
                />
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
                Schedule Objective
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Filters & Search Control Board */}
      <section className="glass-card rounded-2xl p-4 space-y-4">
        {/* Search Input bar */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-on-surface-variant/55" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search objectives by wording or categories..."
            className="w-full bg-surface border border-white/5 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary placeholder-on-surface-variant/40"
          />
        </div>

        {/* Filter Rows */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center justify-between">
          {/* Status Filters */}
          <div className="flex items-center gap-1.5 p-1 bg-surface rounded-lg w-fit border border-white/5">
            {(['All', 'Pending', 'Completed'] as const).map(state => (
              <button
                key={state}
                onClick={() => setFilterState(state)}
                className={`py-1 px-3 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  filterState === state 
                    ? 'bg-primary text-on-primary shadow-sm' 
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {state}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Category Dropdown */}
            <div className="flex items-center gap-1 bg-surface border border-white/5 rounded-lg py-1 px-2.5">
              <Filter className="w-3.5 h-3.5 text-primary" />
              <select
                id="catFilterSelect"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-transparent border-none text-xs font-semibold text-white focus:outline-none"
                aria-label="Filter by Category"
              >
                <option value="All" className="bg-surface-container">All Categories</option>
                {categories.map(c => (
                  <option key={c} value={c} className="bg-surface-container">{c}</option>
                ))}
              </select>
            </div>

            {/* Sorter Dropdown */}
            <div className="flex items-center gap-1 bg-surface border border-white/5 rounded-lg py-1 px-2.5">
              <Sliders className="w-3.5 h-3.5 text-primary" />
              <select
                id="sortBySelect"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'due' | 'priority' | 'text')}
                className="bg-transparent border-none text-xs font-semibold text-white focus:outline-none"
                aria-label="Sort by Option"
              >
                <option value="priority" className="bg-surface-container">Sort by Priority</option>
                <option value="due" className="bg-surface-container">Sort by Due Time</option>
                <option value="text" className="bg-surface-container">Sort Alphabetically</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Tasks Stack */}
      <section className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => {
            const isEditing = editingTaskId === task.id;

            return (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className={`glass-card rounded-2xl p-4 flex flex-col justify-between gap-3 border ${
                  task.done ? 'border-transparent opacity-60' : 
                  task.priority === 'High' ? 'border-error/15 hover:border-error/30' : 'border-white/5 hover:border-white/10'
                } transition-colors`}
              >
                {isEditing ? (
                  /* INLINE EDIT MODE */
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editVal}
                      onChange={(e) => setEditVal(e.target.value)}
                      className="w-full bg-surface border border-white/10 rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-primary"
                    />
                    <div className="grid grid-cols-3 gap-2.5">
                      <select
                        id={`editPrio-${task.id}`}
                        aria-label="Edit Priority"
                        value={editPriority}
                        onChange={(e) => setEditPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                        className="bg-surface border border-white/10 rounded-lg p-1.5 text-xs text-white"
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                      <select
                        id={`editCat-${task.id}`}
                        aria-label="Edit Category"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                        className="bg-surface border border-white/10 rounded-lg p-1.5 text-xs text-white"
                      >
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <input
                        type="text"
                        value={editDue}
                        onChange={(e) => setEditDue(e.target.value)}
                        className="bg-surface border border-white/10 rounded-lg p-1.5 text-xs text-white"
                        placeholder="Due text"
                      />
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => setEditingTaskId(null)}
                        className="bg-white/5 text-white py-1 px-3 rounded-lg text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => saveEdit(task.id)}
                        className="bg-primary text-on-primary font-bold py-1 px-4 rounded-lg text-xs"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  /* DISPLAY MODE */
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleTask(task.id)}
                        aria-label={`Toggle completion of ${task.text}`}
                        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors shrink-0 mt-0.5 cursor-pointer ${
                          task.done 
                            ? 'bg-primary/20 border-primary' 
                            : 'border-primary/40 hover:bg-primary/10'
                        }`}
                      >
                        {task.done && <Check className="w-3.5 h-3.5 text-primary" />}
                      </button>
                      <div>
                        <p className={`text-sm font-semibold transition-all ${
                          task.done ? 'text-on-surface-variant/55 line-through' : 'text-white'
                        }`}>
                          {task.text}
                        </p>
                        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                          {/* Priority badge */}
                          <span className={`px-1.5 py-0.2 rounded text-[10px] uppercase font-bold tracking-widest flex items-center gap-1 ${
                            task.done ? 'bg-white/5 text-on-surface-variant/40' :
                            task.priority === 'High' ? 'bg-error/10 text-error' :
                            task.priority === 'Medium' ? 'bg-secondary/10 text-secondary' :
                            'bg-white/5 text-on-surface-variant/60'
                          }`}>
                            <Flag className="w-2.5 h-2.5" />
                            <span>{task.priority}</span>
                          </span>

                          {/* Category badge */}
                          <span className={`px-1.5 py-0.2 rounded text-[10px] uppercase font-bold tracking-wide flex items-center gap-1 ${
                            task.done ? 'bg-white/5 text-on-surface-variant/40' : 'bg-primary/10 text-primary'
                          }`}>
                            <Tag className="w-2.5 h-2.5" />
                            <span>{task.category}</span>
                          </span>

                          {/* Due Text Badge */}
                          <span className="text-[11px] font-medium text-on-surface-variant flex items-center gap-1 pl-1">
                            <Calendar className="w-3 h-3" />
                            <span>{task.dueText}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => startEdit(task)}
                        aria-label={`Edit task ${task.text}`}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-on-surface-variant hover:text-white transition-colors cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteTask(task.id)}
                        aria-label={`Delete task ${task.text}`}
                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/5 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <div className="glass-card rounded-2xl p-12 text-center text-on-surface-variant font-semibold">
            No matching tasks found. Start by defining your goals above!
          </div>
        )}
      </section>
    </div>
  );
}
