import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => void;
}

export default function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <div className="note-card">
      <button
        className="note-delete"
        title="Удалить"
        onClick={() => onDelete(note.id)}
      >
        ✕
      </button>
      <p className="note-content">{note.content}</p>
    </div>
  );
}
