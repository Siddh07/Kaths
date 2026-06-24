import { getProductSamples } from "@/actions/sample-product";
import SampleProductDataTable from "./_components/sample-product-data-table";

export default async function Page() {
    const response = await getProductSamples();
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }

  return <SampleProductDataTable productSamples={response.data} />;
}