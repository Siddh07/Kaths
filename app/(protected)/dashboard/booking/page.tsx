import { getAllBookings } from "@/actions/booking";
import BookDataTable from "./_components/book-data-table";

export default async function Page() {
  const response = await getAllBookings();
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }

  return <BookDataTable books={response.data} />;
}