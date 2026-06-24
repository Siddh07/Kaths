import { getSubscribers } from "@/actions/subscriber";
import SubscriberDataTable from "./_components/subscriber-data-table";


export default async function Page() {
  const response = await getSubscribers();
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }
  console.log(response.data)

  return <SubscriberDataTable subscribers={response.data} />;
}