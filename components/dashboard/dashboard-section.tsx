"use client";

import type React from "react";

import {
  Book,
  BookOpen,
  Boxes,
  CircleCheck,
  GalleryVerticalEnd,
  Grid2x2,
  Grid3x3,
  PlayCircle,
  ShieldHalf,
  SquareChartGantt,
  Users,
  Youtube,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import PageHeader from "./page-header";
import { MailCheck } from "lucide-react";
import DashBoardPageHeader from "../page-deader";

type DashboardData = {
  counts: {
    categories: number;
    products: number;
    banners: number;
    suscriber: number;
    productSample: number;
  };
  status: number;
  error: boolean;
  msg: string;
};

export default function DashboardSection({ data }: { data: DashboardData }) {
  return (
    <div>
      {/* <PageHeader title="Dashboard" /> */}
      <DashBoardPageHeader title="Overview" />
      <div className="flex flex-col gap-4 mt-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 ">
          <StatsCard
            title="Total Categories"
            value={data.counts.categories}
            description="All available categories"
            icon={<Grid2x2 className="h-5 w-5 text-primary" />}
          />
          <StatsCard
            title="Total Products"
            value={data.counts.products}
            description="All available Products"
            icon={<Boxes className="h-5 w-5 text-yellow-500" />}
          />
          <StatsCard
            title="Total Banners"
            value={data.counts.banners}
            description="All available Banners"
            icon={<GalleryVerticalEnd className="h-5 w-5 text-green-500" />}
          />
          <StatsCard
            title="Total Suscribers"
            value={data.counts.banners}
            description="All available Suscribers"
            icon={<Youtube className="h-5 w-5 text-blue-500" />}
          />
          <StatsCard
            title="Total Product Samples"
            value={data.counts.banners}
            description="All available Product Samplesa"
            icon={<SquareChartGantt className="h-5 w-5 text-pink-500" />}
          />
        </div>
      </div>
    </div>
  );
}

function StatsCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: number | string;
  description: string;
  icon: React.ReactNode;
  isMonetary?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-gray-600 mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
