import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";

export default async function NotesPage() {
  const queryClient = new QueryClient();
  const searchQuery = "";
  const page = 1;

  // Попередньо завантажуємо дані в кеш на сервері
  await queryClient.prefetchQuery({
    queryKey: ["notes", searchQuery, page],
    queryFn: () => fetchNotes(searchQuery, page),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* Жодних пропсів initialData! Гідратація відбудеться через контекст */}
      <NotesClient />
    </HydrationBoundary>
  );
}