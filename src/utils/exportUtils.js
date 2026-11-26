/**
 * Exports a single note as a plain text or markdown file
 */
export function exportNoteAsTxt(note) {
  const filename = `${note.title.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 40) || 'Note'}.txt`;
  
  const content = `=====================================================
Title: ${note.title}
Category: ${note.category || 'Uncategorized'}
Tags: ${note.tags && note.tags.length > 0 ? note.tags.join(', ') : 'None'}
Created: ${new Date(note.createdAt).toLocaleString()}
Last Updated: ${new Date(note.updatedAt).toLocaleString()}
Pinned: ${note.isPinned ? 'Yes' : 'No'}
Favorite: ${note.isFavorite ? 'Yes' : 'No'}
=====================================================

${note.content}
`;

  downloadBlob(content, filename, 'text/plain;charset=utf-8');
}

/**
 * Exports all notes as a JSON backup
 */
export function exportAllNotesAsJson(notes) {
  const filename = `NoteFlow_Backup_${new Date().toISOString().slice(0, 10)}.json`;
  const content = JSON.stringify(notes, null, 2);
  downloadBlob(content, filename, 'application/json');
}

/**
 * Exports all notes into a combined formatted Markdown/Text file
 */
export function exportAllNotesAsTxt(notes) {
  const filename = `NoteFlow_All_Notes_${new Date().toISOString().slice(0, 10)}.txt`;
  let content = `# NoteFlow Archive Export\nExported on: ${new Date().toLocaleString()}\nTotal Notes: ${notes.length}\n\n`;

  notes.forEach((note, idx) => {
    content += `\n-----------------------------------------------------\n`;
    content += `[Note ${idx + 1}] ${note.title}\n`;
    content += `Category: ${note.category} | Tags: ${(note.tags || []).join(', ')}\n`;
    content += `Created: ${new Date(note.createdAt).toLocaleString()} | Updated: ${new Date(note.updatedAt).toLocaleString()}\n`;
    content += `-----------------------------------------------------\n\n`;
    content += `${note.content}\n\n`;
  });

  downloadBlob(content, filename, 'text/plain;charset=utf-8');
}

function downloadBlob(content, filename, contentType) {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
