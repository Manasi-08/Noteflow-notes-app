import { useEffect } from 'react';

/**
 * Custom hook to register global keyboard shortcuts
 * e.g. useKeyboardShortcut('k', () => openSearch(), { ctrlKey: true })
 */
export function useKeyboardShortcut(key, callback, options = {}) {
  const { ctrlOrCmd = false, altKey = false, shiftKey = false } = options;

  useEffect(() => {
    function handleKeyDown(event) {
      const isCmdOrCtrl = event.ctrlKey || event.metaKey;
      
      if (ctrlOrCmd && !isCmdOrCtrl) return;
      if (altKey && !event.altKey) return;
      if (shiftKey && !event.shiftKey) return;

      if (event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        callback(event);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, callback, ctrlOrCmd, altKey, shiftKey]);
}
