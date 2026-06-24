import { getAllBlogs } from "@/actions/blog";
import BlogDataTable from "./(components)/blog-data-table";

export default async function Page() {
  const response = await getAllBlogs();
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }

  return <BlogDataTable blogs={response.data} />;
}
