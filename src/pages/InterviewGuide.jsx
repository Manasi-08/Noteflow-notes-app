import React from 'react';
import { 
  GraduationCap, 
  Printer, 
  CheckCircle2, 
  Code2, 
  Sparkles, 
  HelpCircle, 
  Layers, 
  Zap, 
  ArrowRight,
  BookOpen,
  MessageSquare
} from 'lucide-react';

export default function InterviewGuide() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20 max-w-5xl mx-auto printable-content">
      
      {/* Top Header & Print to PDF Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400 flex items-center gap-1.5 bg-indigo-50 dark:bg-indigo-950/50 px-2.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
              <GraduationCap className="w-4 h-4" /> Comprehensive Interview Master Guide
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            How to Explain NoteFlow in Interviews 🚀
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Complete script, architectural reasoning, and top Q&A to explain this project with full confidence.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/25 active:scale-95 transition-all no-print self-start sm:self-auto shrink-0"
        >
          <Printer className="w-4 h-4" />
          <span>Save / Print as PDF</span>
        </button>
      </div>

      {/* SECTION 1: 30-Second Elevator Pitch */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-5 h-5" />
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            1. The 30-Second Elevator Pitch (What to say first)
          </h2>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-800/40 text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200">
          <p className="font-semibold text-indigo-900 dark:text-indigo-300 mb-1">🗣️ English Script (Speak this in interview):</p>
          <p className="italic">
            "I built <strong>NoteFlow</strong>, a production-grade, local-first notes management SaaS application using <strong>React 18</strong>, <strong>Vite</strong>, and <strong>Tailwind CSS</strong>. Inspired by modern productivity suites like Notion and Linear, it features a debounced auto-saving markdown editor, instant multi-field search, command palette shortcuts (Ctrl+K / Ctrl+N), speech-to-text dictation using the Web Speech API, note color customization, and full offline persistence via LocalStorage. I architected it using clean Context API state management without unnecessary heavy dependencies."
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-800/40 text-xs sm:text-sm leading-relaxed text-gray-800 dark:text-gray-200">
          <p className="font-semibold text-amber-900 dark:text-amber-400 mb-1">💡 Hinglish Explanation (Samajhne ke liye):</p>
          <p>
            "Interviewer ko batayein ki ye sirf ek basic notes app nahi hai, balki ek real-world SaaS productivity tool hai. Isme notes auto-save hote hain, color customize kar sakte hain, voice se bol kar note likh sakte hain (Speech-to-Text), Ctrl+K se quick search khulta hai, aur data browser me safe rehta hai even after refresh. Maine code ko reusable modular components aur React Context API se organize kiya hai."
          </p>
        </div>
      </div>

      {/* SECTION 2: Architecture & Folder Structure */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5 text-purple-600 dark:text-purple-400">
          <Layers className="w-5 h-5" />
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            2. Folder Architecture & Why You Organized It This Way
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
          When the interviewer asks: <em>"Can you walk me through your project structure and component design?"</em>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-indigo-500" /> src/context/
            </span>
            <p className="text-gray-500 dark:text-gray-400">
              <strong>NotesContext</strong> handles notes CRUD, filters, search, and category operations. <strong>ThemeContext</strong> manages dark/light mode. <strong>ToastContext</strong> manages non-blocking floating alerts.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-purple-500" /> src/components/
            </span>
            <p className="text-gray-500 dark:text-gray-400">
              Split into <strong>layout/</strong> (Header, Sidebar, MobileNav), <strong>notes/</strong> (NoteCard, EditorModal, ViewModal, FilterBar), <strong>search/</strong> (QuickSearchModal), and <strong>common/</strong> (ConfirmDialog).
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-emerald-500" /> src/hooks/
            </span>
            <p className="text-gray-500 dark:text-gray-400">
              Custom hooks: <strong>useDebounce</strong> (for efficient search inputs) and <strong>useKeyboardShortcut</strong> (registers global Ctrl+K, Ctrl+N window events with automatic cleanup).
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-1">
            <span className="font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-amber-500" /> src/utils/
            </span>
            <p className="text-gray-500 dark:text-gray-400">
              Separated pure logic: <strong>storage.js</strong> (safe JSON parsing wrapper), <strong>dateUtils.js</strong> (relative time calculations), <strong>colorThemes.js</strong>, and <strong>exportUtils.js</strong> (blobs & file downloads).
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3: Key Technical Features to Demonstrate */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
          <Zap className="w-5 h-5" />
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            3. Key Features to Demonstrate in a Live Demo
          </h2>
        </div>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900 dark:text-white">1. Debounced Auto-Save:</strong>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5">
                Explain: <em>"Instead of saving to LocalStorage on every single keystroke, I implemented a 1000ms debounce timer. This prevents unnecessary JSON serialization overhead and ensures 60 FPS typing performance."</em>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900 dark:text-white">2. Speech-to-Text Voice Dictation:</strong>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5">
                Explain: <em>"In the note editor, I integrated the browser's native Web Speech API (`webkitSpeechRecognition`). Users can simply click 'Dictate' and speak directly into their microphone, and text streams in real time."</em>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900 dark:text-white">3. Global Keyboard Shortcuts (Ctrl+K & Ctrl+N):</strong>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5">
                Explain: <em>"Power users expect keyboard navigation. I created a reusable custom hook `useKeyboardShortcut` that attaches event listeners to window and cleans them up on unmount to prevent memory leaks."</em>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900 dark:text-white">4. Note Color Personalization & Themes:</strong>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5">
                Explain: <em>"Notes are not just plain white or black. Users can assign custom color tints (Indigo, Violet, Mint, Amber, Rose, Cyan) for visual hierarchy, paired with a system-aware Dark & Light theme."</em>
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <strong className="text-gray-900 dark:text-white">5. Print & PDF Exporting:</strong>
              <p className="text-gray-500 dark:text-gray-400 mt-0.5">
                Explain: <em>"I added print-friendly `@media print` CSS so users can click 'Save as PDF' on any note or guide to produce clean, professional documents without navigation sidebars."</em>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Top 10 Questions Interviewers Ask & Exact Answers */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5 text-blue-600 dark:text-blue-400">
          <HelpCircle className="w-5 h-5" />
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            4. Top 10 Questions Interviewers Ask (With Exact Answers)
          </h2>
        </div>

        <div className="space-y-4 text-xs sm:text-sm divide-y divide-gray-100 dark:divide-gray-800">
          
          <div className="pt-3 first:pt-0 space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Q1: Why did you choose React Context API over Redux or Zustand?
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Answer:</strong> "For an offline-first notes application where the state lives in the client, Redux would introduce unnecessary boilerplate. React's Context API with `useMemo` and custom hooks provides clean, centralized state management with zero external bundle overhead."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Q2: How do you prevent re-rendering issues with React Context?
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Answer:</strong> "I separated contexts by responsibility: `ThemeContext` for themes, `ToastContext` for alerts, and `NotesContext` for data. Furthermore, I memoized derived computations like `filteredNotes` and `stats` using `useMemo`, and wrapped updater functions with `useCallback`."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Q3: What happens if a user refreshes the page on `/notes` on a production host like Vercel?
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Answer:</strong> "In client-side single page applications (SPAs), direct navigation to subroutes would normally return a 404 from the server. I solved this by adding a `vercel.json` configuration file with rewrite rules redirecting all requests to `/index.html`."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Q4: How did you implement Debouncing in the Search and Auto-Save?
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Answer:</strong> "In `useDebounce`, I used `setTimeout` inside a `useEffect` hook that clears the previous timer on every change. If the user stops typing for 300ms (search) or 1000ms (auto-save), only then is the update executed."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Q5: How does LocalStorage persistence handle corrupted data or empty state?
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Answer:</strong> "I encapsulated LocalStorage interactions inside a utility `storage.js` with `try...catch` blocks. If `localStorage.getItem` fails or the JSON is malformed, it gracefully falls back to predefined mock data without crashing the UI."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Q6: Why did you use UUID instead of array index for note IDs?
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Answer:</strong> "Using array indices as React keys causes severe reconciliation bugs when items are filtered, deleted, or sorted. UUID ensures a globally unique, immutable key for every note."
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <h3 className="font-bold text-gray-900 dark:text-white">
              Q7: How did you make the design responsive for mobile and tablet?
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Answer:</strong> "I used Tailwind CSS mobile-first utility classes (`sm:`, `md:`, `lg:`). On desktop, the sidebar is fixed. On mobile, the hamburger button toggles a slide-in navigation drawer with a darkened backdrop overlay."
            </p>
          </div>

        </div>
      </div>

      {/* SECTION 5: Interviewer Impression Tips */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-transparent border border-indigo-200 dark:border-indigo-800/40 space-y-3">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-500" />
          Pro Tip for Demonstrating NoteFlow
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          When sharing your screen during an interview:
        </p>
        <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
          <li>Press <strong>Ctrl + K</strong> to show the command palette search instantly.</li>
          <li>Press <strong>Ctrl + N</strong> to open the note editor, type a title, click a <strong>color swatch</strong>, and show the live auto-save indicator.</li>
          <li>Click the <strong>Dictate</strong> button and speak a few words to show the Speech-to-Text capability.</li>
          <li>Toggle <strong>Dark Mode</strong> and <strong>Light Mode</strong> to show theme persistence.</li>
          <li>Click <strong>Export JSON</strong> in Settings to demonstrate full data portability.</li>
        </ol>
      </div>

    </div>
  );
}
