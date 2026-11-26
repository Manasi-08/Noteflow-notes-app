import React from 'react';
import { 
  GraduationCap, 
  Printer, 
  CheckCircle2, 
  Code2, 
  Layers, 
  Zap, 
  HelpCircle, 
  BookOpen
} from 'lucide-react';

export default function InterviewGuide() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 pb-20 max-w-4xl mx-auto printable-content animate-fade-in">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-gray-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" /> Fresher React.js Interview Prep
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How to Explain NoteFlow in Interviews 🚀
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-1">
            Honest architectural reasoning, component breakdown, and exact answers to interview questions.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all no-print self-start sm:self-auto shrink-0 shadow-sm"
        >
          <Printer className="w-4 h-4" />
          <span>Save as PDF</span>
        </button>
      </div>

      {/* 1. Elevator Pitch */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          1. The 30-Second Elevator Pitch
        </h2>

        <div className="p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/40 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-gray-200">
          <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-1">🗣️ English Script:</p>
          <p className="italic">
            "I built <strong>NoteFlow</strong>, a responsive notes management application using <strong>React 18</strong>, <strong>Vite</strong>, and <strong>Tailwind CSS</strong>. It features full CRUD operations, a 1-second debounced auto-save engine, real-time search across titles and content, category filtering, dark/light theme support, and persistent browser storage via LocalStorage. I structured the application using clean reusable components and React Context API."
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-gray-200">
          <p className="font-semibold text-amber-900 dark:text-amber-400 mb-1">💡 Hinglish Explanation:</p>
          <p>
            "Interviewer ko bataiye ki ye ek clean notes app hai jisme user notes create, edit, pin, favorite, aur category ke according filter kar sakta hai. Page refresh hone par bhi notes gayab nahi hote kyunki data LocalStorage mein save hota hai. Code ko modular React components aur Context API ke saath organize kiya hai."
          </p>
        </div>
      </div>

      {/* 2. Component Architecture */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          2. Folder Structure & Component Architecture
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-indigo-600" /> src/context/
            </span>
            <p className="text-slate-600 dark:text-gray-400">
              <strong>NotesContext</strong> manages notes list, filters, categories, and real calculations. <strong>ThemeContext</strong> toggles dark and light mode. <strong>ToastContext</strong> manages status alerts.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-purple-600" /> src/components/
            </span>
            <p className="text-slate-600 dark:text-gray-400">
              Reusable UI blocks: <strong>NoteCard</strong> (grid & list view), <strong>NoteEditorModal</strong> (clean editor), <strong>FilterBar</strong>, <strong>Sidebar</strong>, and <strong>ConfirmDialog</strong>.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-sky-600" /> src/hooks/
            </span>
            <p className="text-slate-600 dark:text-gray-400">
              Custom hooks: <strong>useDebounce</strong> for delayed search/saving, and <strong>useKeyboardShortcut</strong> for global Ctrl+K / Ctrl+N event listeners with unmount cleanup.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-gray-800 bg-slate-50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-emerald-600" /> src/utils/
            </span>
            <p className="text-slate-600 dark:text-gray-400">
              Utility functions: <strong>storage.js</strong> (safe JSON parser), <strong>dateUtils.js</strong> (relative time e.g. "2h ago"), and <strong>exportUtils.js</strong> (text/json downloads).
            </p>
          </div>
        </div>
      </div>

      {/* 3. Top Interview Questions */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-gray-800 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          3. Top Interview Questions & Answers
        </h2>

        <div className="space-y-3 text-xs sm:text-sm divide-y divide-slate-100 dark:divide-gray-800">
          <div className="pt-3 first:pt-0 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Q1: How does the debounced auto-save work?
            </h4>
            <p className="text-slate-600 dark:text-gray-300">
              "When a user types in the editor, we don't save to LocalStorage immediately on every single keystroke. Instead, a `setTimeout` of 1000ms is initialized. If the user types another character before 1000ms elapses, `clearTimeout` clears the previous timer. Only when the user pauses for 1 second does the save function execute."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Q2: Why did you use React Context instead of Redux?
            </h4>
            <p className="text-slate-600 dark:text-gray-300">
              "For a client-side note application, Redux would add unnecessary boilerplate. React Context API combined with `useState` and `useCallback` provides clean, centralized state management with zero additional package size."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Q3: How do you prevent memory leaks when listening for keyboard shortcuts?
            </h4>
            <p className="text-slate-600 dark:text-gray-300">
              "In `useKeyboardShortcut`, the `useEffect` hook registers an event listener on `window`. When the component unmounts, the returned cleanup function calls `window.removeEventListener`, ensuring event listeners don't accumulate in memory."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Q4: Why use UUID instead of array index as key in React lists?
            </h4>
            <p className="text-slate-600 dark:text-gray-300">
              "If we use array indices as keys and a user deletes or sorts notes, React's reconciliation algorithm gets confused because the indices shift, leading to UI bugs. UUID gives each note an immutable, unique identifier."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h4 className="font-bold text-slate-900 dark:text-white">
              Q5: How did you implement dark mode with Tailwind CSS?
            </h4>
            <p className="text-slate-600 dark:text-gray-300">
              "We configured `darkMode: 'class'` in `tailwind.config.js`. In `ThemeContext`, when the user toggles dark mode, we toggle the `.dark` class on `document.documentElement` and save the user's choice in LocalStorage."
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

