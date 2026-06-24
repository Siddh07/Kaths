import { getProducts } from "@/actions/product";
import AlertBox from "@/components/alert-box";
import ProductDataTable from "./(components)/product-data-table";

export const revalidate = 3600; // revalidate every hour
export default async function Page() {
  const results = await getProducts();

  if (results.error) {
    return (
      <AlertBox
        variant="destructive"
        title="Error"
        description={`${results.error}`}
      />
    );
  }


  return (
    <>
      <ProductDataTable products={results.data || []} />
    </>
  );
}
