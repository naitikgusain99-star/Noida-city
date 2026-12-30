import { useState } from 'react';
import type { FormEvent } from 'react';

interface NoteFormProps {
  onAdd: (title: string, body: string) => Promise<void>;
}

export default function NoteForm({ onAdd }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed || saving) return;

    setSaving(true);
    setError(null);
    try {
      await onAdd(trimmed, body.trim());
      setTitle('');
      setBody('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save the note. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        className="note-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title"
        maxLength={120}
        aria-label="Note title"
      />
      <textarea
        className="note-textarea"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Write something... (optional)"
        rows={3}
        aria-label="Note body"
      />
      {error && <p className="note-error" role="alert">{error}</p>}
      <button className="note-button" type="submit" disabled={saving || !title.trim()}>
        {saving ? 'Saving...' : 'Add note'}
      </button>
    </form>
  );
}
