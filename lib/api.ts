import axios from "axios";
import type { Note, NewNote } from "@/types/note";

export interface NoteSearchResponse {
  notes: Note[];
  totalPages: number;
}

const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
});

// Функція для отримання актуального токена
const getAuthHeader = () => {
  const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export async function fetchNotes(
  searchQuery: string = "",
  page: number = 1
): Promise<NoteSearchResponse> {
  const response = await api.get<NoteSearchResponse>(`/notes`, {
    headers: getAuthHeader(),
    params: {
      search: searchQuery,
      perPage: 12,
      page,
    },
  });
  return response.data;
}

export async function createNote(noteData: NewNote): Promise<Note> {
  const response = await api.post<Note>(`/notes`, noteData, {
    headers: getAuthHeader(),
  });
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response = await api.delete<Note>(`/notes/${id}`, {
    headers: getAuthHeader(),
  });
  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response = await api.get<Note>(`/notes/${id}`, {
    headers: getAuthHeader(),
  });
  return response.data;
}