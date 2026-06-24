"use client";

import * as React from "react";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
// import LunchDialog from "@/components/dashboard/lunch-dialog";
// import ThemeSwitcher from "@/components/dashboard/theme-switcher";
import Image from "next/image";
// import { FENZORA_LOGO } from "@/constants";
import Link from "next/link";

export default function DashboardHeader() {
  return (
    <header className="flex border-b h-14 shrink-0 items-center justify-between gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
      <div className="flex items-center gap-2 px-4">
        <SidebarTrigger className="-ml-1 " />
        <Separator
          orientation="vertical"
          className="mr-1 h-6"
        />

        <Link href={"/dashboard"}>
          {/* <Image
            src={FENZORA_LOGO}
            priority
            alt="Fenzora logo"
            width={100}
            height={30}
          /> */}
        </Link>
      </div>
      <div className="flex items-center gap-2 pr-4">
       
      </div>
    </header>
  );
}