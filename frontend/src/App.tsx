import { useEffect, useState, useCallback } from 'react';
import type { Note } from './types';
import { fetchNotes, createNote, deleteNote } from './api/notesApi';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';
import './index.css';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const loadNotes = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const data = await fetchNotes();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить заметки');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // первоначальная загрузка списка
  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  async function handleAdd(content: string) {
    setError('');
    try {
      await createNote(content);
      await loadNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось добавить заметку');
    }
  }

  async function handleDelete(id: number) {
    setError('');
    try {
      await deleteNote(id);
      await loadNotes();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось удалить заметку');
    }
  }

  return (
    <div className="app">
      <header className="notes-header">
        <h1>Notes</h1>
        <button
          className="refresh-btn"
          title="Обновить"
          onClick={loadNotes}
          disabled={isLoading}
        >
          ⟲
        </button>
      </header>

      {error && <div className="notes-error">{error}</div>}
      {isLoading && <div className="notes-loading">Загрузка...</div>}

      <NotesList notes={notes} onDelete={handleDelete} />

      <NotesForm onAdd={handleAdd} disabled={isLoading} />
    </div>
  );
}
