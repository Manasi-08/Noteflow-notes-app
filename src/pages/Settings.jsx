import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  Download, 
  FileText, 
  RotateCcw, 
  Trash2, 
  Command, 
  Check, 
  ShieldCheck,
  HardDrive,
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';
import { exportAllNotesAsJson, exportAllNotesAsTxt } from '../utils/exportUtils';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { notes, resetToSampleData, clearAllNotes } = useNotes();

  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in pb-16 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <SettingsIcon className="w-7 h-7 text-indigo-500" />
          Settings & Preferences
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
          Customize your workspace experience, manage backups, and review shortcuts.
        </p>
      </div>

      {/* Featured Banner: Interview Explanation Guide */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white shadow-xl shadow-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 text-white">
              Candidate Cheatsheet
            </span>
          </div>
          <h3 className="text-lg font-bold">Interview Explanation Master Guide & PDF</h3>
          <p className="text-xs text-indigo-100 max-w-xl">
            Want to explain this project to an interviewer like a Senior Engineer? Access our comprehensive script, architectural defense, and top 10 interview questions with one-click PDF printing.
          </p>
        </div>
        <Link
          to="/interview-guide"
          className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-white text-indigo-600 hover:bg-indigo-50 shadow-md transition-all shrink-0 flex items-center gap-1.5"
        >
          <GraduationCap className="w-4 h-4" />
          <span>Open Guide</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Section 1: Appearance */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            Appearance & Theme
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Select your preferred visual mode for working in NoteFlow.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {/* Dark Mode Card */}
          <div
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
              theme === 'dark'
                ? 'border-indigo-500 bg-indigo-50/10 dark:bg-indigo-950/20'
                : 'border-gray-200 dark:border-gray-800 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B0F19] text-indigo-400 flex items-center justify-center border border-gray-700">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Dark Dashboard</h4>
                <p className="text-xs text-gray-400">Deep navy & charcoal SaaS style</p>
              </div>
            </div>
            {theme === 'dark' && <Check className="w-5 h-5 text-indigo-500" />}
          </div>

          {/* Light Mode Card */}
          <div
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
              theme === 'light'
                ? 'border-indigo-500 bg-indigo-50/20'
                : 'border-gray-200 dark:border-gray-800 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-amber-500 flex items-center justify-center border border-gray-200 shadow-sm">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Light Dashboard</h4>
                <p className="text-xs text-gray-400">Clean, warm-slate daylight view</p>
              </div>
            </div>
            {theme === 'light' && <Check className="w-5 h-5 text-indigo-500" />}
          </div>
        </div>
      </div>

      {/* Section 2: Data Backup & Export */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-indigo-500" />
            Data Management & Export
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Export your notes for safe-keeping or reset your local workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => exportAllNotesAsJson(notes)}
            className="flex items-center justify-between p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left"
          >
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Download className="w-4 h-4 text-indigo-500" />
                Export as JSON Backup
              </h4>
              <p className="text-[11px] text-gray-400 mt-0.5">Full structured backup of all {notes.length} notes</p>
            </div>
          </button>

          <button
            onClick={() => exportAllNotesAsTxt(notes)}
            className="flex items-center justify-between p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-left"
          >
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-500" />
                Export as TXT Archive
              </h4>
              <p className="text-[11px] text-gray-400 mt-0.5">Combined human-readable text document</p>
            </div>
          </button>
        </div>

        {/* Danger Zone Actions */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-500" />
            <span>Restore Sample Data</span>
          </button>

          <button
            onClick={() => setConfirmClear(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/40 hover:bg-rose-100 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Notes</span>
          </button>
        </div>
      </div>

      {/* Section 3: Keyboard Shortcuts */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200/80 dark:border-gray-800/80 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Command className="w-5 h-5 text-indigo-500" />
            Keyboard Shortcuts Reference
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Boost your daily note-taking speed with global hotkeys.
          </p>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-gray-800/80 text-xs sm:text-sm">
          <div className="py-2.5 flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300">Quick Global Search Modal</span>
            <kbd className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 font-mono text-xs font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
              Ctrl + K / ⌘ + K
            </kbd>
          </div>
          <div className="py-2.5 flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300">Create New Note</span>
            <kbd className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 font-mono text-xs font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
              Ctrl + N / ⌘ + N
            </kbd>
          </div>
          <div className="py-2.5 flex items-center justify-between">
            <span className="text-gray-700 dark:text-gray-300">Close Editor or Modals</span>
            <kbd className="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 font-mono text-xs font-semibold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
              Escape
            </kbd>
          </div>
        </div>
      </div>

      {/* Section 4: System & Architecture Info */}
      <div className="p-6 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-500/20 flex items-start gap-4">
        <ShieldCheck className="w-6 h-6 text-indigo-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-sm font-bold text-gray-900 dark:text-white">NoteFlow V1.0.0 Production Release</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Crafted with React 18, Vite, Tailwind CSS, and Lucide Icons. Features local-first auto-save architecture, zero external telemetry, and offline-first storage persistence.
          </p>
        </div>
      </div>

      {/* Confirm Reset Dialog */}
      <ConfirmDialog
        isOpen={confirmReset}
        title="Restore Demonstration Sample Data?"
        message="This will overwrite current notes with the default high-quality SaaS sample roadmap and brainstorming notes."
        confirmText="Yes, Restore"
        confirmVariant="primary"
        onConfirm={() => {
          resetToSampleData();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />

      {/* Confirm Clear Dialog */}
      <ConfirmDialog
        isOpen={confirmClear}
        title="Permanently Clear All Notes?"
        message="This will permanently delete every note in your workspace. Ensure you have exported a JSON backup first if needed."
        confirmText="Yes, Delete All"
        confirmVariant="danger"
        onConfirm={() => {
          clearAllNotes();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />

    </div>
  );
}
