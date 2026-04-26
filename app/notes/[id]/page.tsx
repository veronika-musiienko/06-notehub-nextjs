
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";

export default async function NotesPage() {
  const queryClient = new QueryClient();
  const searchQuery = "";
  const page = 1;

  // 1. Попередньо завантажуємо дані в кеш на сервері
  await queryClient.prefetchQuery({
    queryKey: ["notes", searchQuery, page],
    queryFn: () => fetchNotes(searchQuery, page),
  });

  return (
    // 2. Обгортаємо в HydrationBoundary, щоб клієнт бачив цей кеш
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient 
        initialData={await fetchNotes(searchQuery, page)} 
        searchQuery={searchQuery}
        currentPage={page}
      />
    </HydrationBoundary>
  );
}