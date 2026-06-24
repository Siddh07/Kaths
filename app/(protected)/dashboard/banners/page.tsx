import BannerDataTable from "./banner-data-table"; 
import { getBanners } from "@/actions/banner";

export default async function Page() {
    const response = await getBanners();
  if (response.error || !response.data) {
    return <p className="text-red-400">Oops! Something went wrong.</p>;
  }

  return <BannerDataTable banners={response.data} />;
}