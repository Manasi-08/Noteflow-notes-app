import React, { useState } from 'react';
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
  HardDrive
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
    <div className="space-y-8 pb-16 max-w-4xl animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
          <SettingsIcon className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
          Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 mt-1">
          Customize your theme preferences, export backups, and view keyboard shortcuts.
        </p>
      </div>

      {/* Section 1: Appearance & Themes */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-gray-800 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Appearance Theme
          </h2>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
            Switch between modern light daylight theme and deep navy dark mode.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {/* Light Mode Card */}
          <div
            onClick={() => setTheme('light')}
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
              theme === 'light'
                ? 'border-indigo-600 bg-indigo-50/20'
                : 'border-slate-200 dark:border-gray-800 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white text-amber-500 flex items-center justify-center border border-slate-200 shadow-sm">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Light Mode</h4>
                <p className="text-xs text-slate-500 dark:text-gray-400">White background & soft lavender</p>
              </div>
            </div>
            {theme === 'light' && <Check className="w-5 h-5 text-indigo-600" />}
          </div>

          {/* Dark Mode Card */}
          <div
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
              theme === 'dark'
                ? 'border-indigo-500 bg-indigo-950/20'
                : 'border-slate-200 dark:border-gray-800 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B0F19] text-indigo-400 flex items-center justify-center border border-gray-700">
                <Moon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Dark Mode</h4>
                <p className="text-xs text-slate-500 dark:text-gray-400">Deep navy & charcoal cards</p>
              </div>
            </div>
            {theme === 'dark' && <Check className="w-5 h-5 text-indigo-500" />}
          </div>
        </div>
      </div>

      {/* Section 2: Data Management & Export */}
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-gray-800 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Data Management & Export
          </h2>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
            Download your notes for safe-keeping or manage your local browser storage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            onClick={() => exportAllNotesAsJson(notes)}
            className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-gray-800 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors text-left"
          >
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Export as JSON Backup
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Full structured backup file ({notes.length} notes)</p>
            </div>
          </button>

          <button
            onClick={() => exportAllNotesAsTxt(notes)}
            className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 dark:border-gray-800 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-colors text-left"
          >
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                Export as TXT Document
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Consolidated human-readable text document</p>
            </div>
          </button>
        </div>

        {/* Restore / Clear Buttons */}
        <div className="pt-4 border-t border-slate-200 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setConfirmReset(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-gray-300 bg-slate-100 dark:bg-gray-800 hover:bg-slate-200 dark:hover:bg-gray-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-500" />
            <span>Reset to Starter Notes</span>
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
      <div className="bg-white dark:bg-[#111827] rounded-2xl border border-slate-200 dark:border-gray-800 p-6 shadow-sm space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Command className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Keyboard Shortcuts
          </h2>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
            Speed up your daily workflow with global hotkeys.
          </p>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-gray-800 text-xs sm:text-sm">
          <div className="py-2.5 flex items-center justify-between">
            <span className="text-slate-700 dark:text-gray-300">Quick Search Modal</span>
            <kbd className="px-2 py-1 rounded bg-slate-100 dark:bg-gray-800 font-mono text-xs font-semibold text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700">
              Ctrl + K
            </kbd>
          </div>
          <div className="py-2.5 flex items-center justify-between">
            <span className="text-slate-700 dark:text-gray-300">Create New Note</span>
            <kbd className="px-2 py-1 rounded bg-slate-100 dark:bg-gray-800 font-mono text-xs font-semibold text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700">
              Ctrl + N
            </kbd>
          </div>
          <div className="py-2.5 flex items-center justify-between">
            <span className="text-slate-700 dark:text-gray-300">Close Editor or Modals</span>
            <kbd className="px-2 py-1 rounded bg-slate-100 dark:bg-gray-800 font-mono text-xs font-semibold text-slate-700 dark:text-gray-300 border border-slate-200 dark:border-gray-700">
              Escape
            </kbd>
          </div>
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        isOpen={confirmReset}
        title="Reset to Starter Notes?"
        message="This will replace current notes with the default clean starter notes."
        confirmText="Yes, Reset"
        confirmVariant="primary"
        onConfirm={() => {
          resetToSampleData();
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />

      <ConfirmDialog
        isOpen={confirmClear}
        title="Permanently Clear All Notes?"
        message="This will delete all notes from your browser's local storage. This action cannot be undone."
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
