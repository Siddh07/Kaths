import React from "react";
import { getDashboardOverview } from "@/actions/overview";
import DashboardSection from "@/components/dashboard/dashboard-section";

export default async function Page() {
  const response = await getDashboardOverview();
  if (response.error) {
    return <div>{response.msg}</div>;
  }

  return <DashboardSection data={response as any} />;
}