import { useEffect, useRef, useState } from 'react';

const KEY = 'fu-note-react';

export function NoteAutosave() {
  // Lazy initial state: read localStorage once, not on every render
  const [note, setNote] = useState(() => localStorage.getItem(KEY) ?? '');
  const [status, setStatus] = useState('Saved');
  const firstRun = useRef(true);

  // Runs after render whenever `note` changes. The cleanup runs before
  // the next run, so only the last keystroke in a 600 ms window is saved.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false; // effects also run on mount — skip that one
      return;
    }
    setStatus('Typing…');
    const timer = setTimeout(() => {
      localStorage.setItem(KEY, note);
      setStatus(`Saved at ${new Date().toLocaleTimeString()}`);
    }, 600);
    return () => clearTimeout(timer);
  }, [note]);

  return (
    <div className="field">
      <label htmlFor="react-note">Note about this contact</label>
      <textarea id="react-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
      <p className="hint">{status}</p>
    </div>
  );
}
