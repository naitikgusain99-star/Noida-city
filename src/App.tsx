import { useCallback, useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import type { Note } from './lib/types';
import NoteForm from './components/NoteForm';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadNotes = useCallback(async () => {
    setLoadError(null);
    const { data, error } = await supabase
      .from('notes')
      .select('id, title, body, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      setLoadError('Could not load your notes. Please try again.');
      return;
    }
    setNotes(data ?? []);
  }, []);

  useEffect(() => {
    loadNotes().finally(() => setLoading(false));
  }, [loadNotes]);

  async function handleAdd(title: string, body: string) {
    const { data, error } = await supabase
      .from('notes')
      .insert({ title, body })
      .select('id, title, body, created_at')
      .maybeSingle();

    if (error) throw new Error(error.message);
    if (data) setNotes((prev) => [data, ...prev]);
  }

  async function handleDelete(id: string) {
    const { error } = await supabase.from('notes').delete().eq('id', id);
    if (error) return;
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Notes</h1>
        <p className="subtitle">Saved to your project database</p>
      </header>

      <NoteForm onAdd={handleAdd} />

      {loading ? (
        <p className="status">Loading notes...</p>
      ) : loadError ? (
        <div className="status status-error" role="alert">
          <p>{loadError}</p>
          <button className="note-button" onClick={() => loadNotes()}>
            Retry
          </button>
        </div>
      ) : notes.length === 0 ? (
        <p className="status">No notes yet. Add your first one above.</p>
      ) : (
        <ul className="note-list">
          {notes.map((note) => (
            <li key={note.id} className="note-card">
              <div className="note-content">
                <h2>{note.title}</h2>
                {note.body && <p>{note.body}</p>}
                <time>{new Date(note.created_at).toLocaleString()}</time>
              </div>
              <button
                className="delete-button"
                onClick={() => handleDelete(note.id)}
                aria-label={`Delete note: ${note.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
