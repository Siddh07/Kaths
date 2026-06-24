import { getBlog } from "@/actions/blog";
import React from "react";
import BlogEditSection from "../../(components)/blog-edit-section";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await getBlog(id);
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }

  console.log(response.data);

  return <BlogEditSection blog={response.data} />;
}
