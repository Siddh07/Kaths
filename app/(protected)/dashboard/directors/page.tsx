import DirectorDataTable from "./_components/director-data-table";
import { getAllDirector } from "@/actions/director";

export default async function Page() {
  const response = await getAllDirector();
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }

  return <DirectorDataTable director={response.data} />;
}
