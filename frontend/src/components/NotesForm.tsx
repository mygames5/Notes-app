import { useState, type FormEvent } from 'react';

interface NotesFormProps {
  onAdd: (content: string) => void;
  disabled?: boolean;
}

export default function NotesForm({ onAdd, disabled }: NotesFormProps) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = content.trim();
    if (!trimmed) {
      setError('Текст заметки не может быть пустым');
      return;
    }

    setError('');
    onAdd(trimmed);
    setContent('');
  }

  return (
    <form className="notes-form" onSubmit={handleSubmit}>
      <label className="notes-form-label">New Note</label>

      <div className="notes-form-box">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={disabled}
          rows={4}
        />
        <button
          type="submit"
          className="notes-send-btn"
          title="Добавить"
          disabled={disabled}
        >
          ▶
        </button>
      </div>

      {error && <div className="notes-form-error">{error}</div>}
    </form>
  );
}
