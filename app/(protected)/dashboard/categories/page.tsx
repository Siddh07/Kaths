import CategoryDataTable from "./(components)/category-data-table";
import { getCategories } from "@/actions/category";
import AlertBox from "@/components/alert-box";

export const revalidate = 3600; // revalidate every hour
export default async function Page() {
  const results = await getCategories();

  if (results.error) {
    return (
      <AlertBox
        variant="destructive"
        title="Error"
        description={`${results.error}`}
      />
    );
  }

  return <CategoryDataTable categories={results.data ?? []} />
  
  ;
}
