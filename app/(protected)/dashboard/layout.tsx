import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import DashboardHeader from "@/components/dashboard-header";
import AppSideBar from "@/components/app-sidebar";
import { Toaster } from "sonner";
import { ClerkProvider } from "@clerk/nextjs";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider dynamic>
      <SidebarProvider>
        <AppSideBar />
        <SidebarInset className="overflow-x-hidden">
          <DashboardHeader />
          <div className=" p-4">{children}</div>
          <Toaster />
        </SidebarInset>
      </SidebarProvider>
    </ClerkProvider>
  );
}
