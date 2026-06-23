import type { Note } from '../types';

const BASE_URL = 'http://localhost:7070/notes';

// получить список всех заметок
export async function fetchNotes(): Promise<Note[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) {
    throw new Error(`Не удалось загрузить заметки (${res.status})`);
  }
  return res.json();
}

// добавить новую заметку
export async function createNote(content: string): Promise<void> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: 0, content }),
  });
  if (!res.ok) {
    throw new Error(`Не удалось добавить заметку (${res.status})`);
  }
}

// удалить заметку по id
export async function deleteNote(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    throw new Error(`Не удалось удалить заметку (${res.status})`);
  }
}
