import { fetchNoteById } from "@/lib/api";
import { QueryClient, dehydrate, HydrationBoundary } from "@tanstack/react-query";
import NoteDetailsClient from "./NoteDetails.client";

type Props = { params: Promise<{ id: string }> };

export default async function NoteDetails({ params }: Props) {
  const queryClient = new QueryClient();
  const { id } = await params;

  
  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    
    <HydrationBoundary state={dehydrate(queryClient)}>
      {/* Тепер клієнтський компонент просто отримує id, а дані він підхопить із кешу автоматично */}
      <NoteDetailsClient id={id} />
    </HydrationBoundary>
  );
}
