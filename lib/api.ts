import axios from "axios";
import type { Note, NewNote } from "@/types/note"; // Перевір, чи папка types у src

export interface NoteSearchResponse {
  notes: Note[];
  totalPages: number;
}

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

// Отр токен
const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

// для заголовків
const getHeaders = () => ({
  Authorization: `Bearer ${token}`,
});

// Отр нотаток
export async function fetchNotes(
  searchQuery: string = "",
  page: number = 1
): Promise<NoteSearchResponse> {
  const response = await axios.get<NoteSearchResponse>(`/notes`, {
    headers: getHeaders(),
    params: {
      search: searchQuery,
      perPage: 12,
      page,
    },
  });
  return response.data;
}

// Створення нової нотатки
export async function createNote(noteData: NewNote): Promise<Note> {
  const response = await axios.post<Note>(`/notes`, noteData, {
    headers: getHeaders(),
  });
  return response.data;
}

// Видалення нотатки
export async function deleteNote(id: string): Promise<Note> {
  const response = await axios.delete<Note>(`/notes/${id}`, {
    headers: getHeaders(),
  });
  return response.data;
}

// Деталі нотатки за ID
export async function fetchNoteById(id: string): Promise<Note> {
  const response = await axios.get<Note>(`/notes/${id}`, {
    headers: getHeaders(),
  });
  return response.data;
}