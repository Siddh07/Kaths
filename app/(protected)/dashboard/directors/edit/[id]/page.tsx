
import { getDirectors } from "@/actions/director";
import React from "react";
import DirectorEditSection from "../../_components/director-edit-section";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const response = await getDirectors(id);
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }

  console.log(response.data);

  return <DirectorEditSection director={response.data} />;
}
