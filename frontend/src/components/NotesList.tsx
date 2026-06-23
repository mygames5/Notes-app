import type { Note } from '../types';
import NoteCard from './NoteCard';

interface NotesListProps {
  notes: Note[];
  onDelete: (id: number) => void;
}

export default function NotesList({ notes, onDelete }: NotesListProps) {
  if (notes.length === 0) {
    return <div className="notes-empty">Заметок пока нет</div>;
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}
