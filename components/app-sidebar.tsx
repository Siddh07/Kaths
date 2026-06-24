"use client";
import * as React from "react";
import {
  BadgeCheck,
  Boxes,
  ChevronsUpDown,
  GalleryVerticalEnd,
  Info,
  LogOut,
  Youtube,
  User2Icon,
  Grid2x2,
  House,
  SquareChartGantt,
  BookLockIcon
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { useClerk, useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default function AppSideBar() {
  const user = useUser();
  const router = useRouter();

  const { signOut } = useClerk();
  const pathname = usePathname();

  const handleLogout = () => {
    signOut({ redirectUrl: "/" });
    toast.success("You have been logged out.");
    router.push("/");
  };

  const data = {
    user: {
      name: user.user?.firstName + " " + user.user?.lastName,
      email: user.user?.primaryEmailAddress?.emailAddress,
      avatar: user.user?.imageUrl,
    },

    mainNavs: {
      dashboard: [
        {
          name: "Home",
          url: "/dashboard/",
          icon: House,
          iconColor: "text-yellow-500",
        },
        {
          name: "Categories",
          url: "/dashboard/categories",
          icon: Grid2x2 ,
          iconColor: "text-purple-500",
        },
        {
          name: "Products",
          url: "/dashboard/products",
          icon: Boxes,
          iconColor: "text-orange-500",
        },

        {
          name: "Banners",
          url: "/dashboard/banners",
          icon: GalleryVerticalEnd,
          iconColor: "text-green-500",
        },

          {
          name: "New Sample",
          url: "/dashboard/sample-product",
          icon: SquareChartGantt,
          iconColor: "text-pink-500",
        },
        {
          name: "Booking",
          url: "/dashboard/booking",
          icon: BookLockIcon,
          iconColor: "text-pink-500",
        },

        {
          name: "Subscriber",
          url: "/dashboard/subscriber",
          icon: Youtube,
          iconColor: "text-pink-500",
        },

        {
          name: "Information",
          url: "/dashboard/information",
          icon: Info,
          iconColor: "text-blue-500",
        },
      ],
    },
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="bg-white">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild className=" border">
                <SidebarMenuButton
                  size="lg"
                  className="flex items-center gap-4"
                >
                  <Image
                    src="/logo/logo-removebg.png"
                    alt="img"
                    height={100}
                    width={100}
                    className="h-12 w-12"
                  />
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">Alashan </span>
                    <span className="truncate text-xs">Cashmere</span>
                  </div>

                </SidebarMenuButton>
              </DropdownMenuTrigger>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="bg-white">
        {Object.entries(data.mainNavs).map(([key, value]) => (
          <SidebarGroup key={key}>
            <SidebarGroupLabel className=" capitalize">{key}</SidebarGroupLabel>
            <SidebarMenu>
              {value.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <Link href={item.url}>
                    <SidebarMenuButton
                      className={
                        pathname.split("/")[2] === item.url.split("/")[2]
                          ? "bg-primary active:bg-primary hover:bg-primary   text-white hover:text-white  "
                          : " "
                      }
                    >
                      <item.icon className={`size-4 ${item.iconColor}`} />
                      <span className="truncate">{item.name}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="bg-white">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  variant={"default"}
                  className=" border  data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                >
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={data.user.avatar} alt="User name" />
                    <AvatarFallback className="rounded-lg">C</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">
                      Alashan Cashmere
                    </span>
                    <span className="truncate text-xs">{data.user.email}</span>
                  </div>

                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              {/* Rest of the dropdown menu content remains the same */}
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage src={user.user?.imageUrl} alt="User name" />
                      <AvatarFallback className="rounded-lg">C</AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold"> Cashmere</span>
                      <span className="truncate text-xs">
                        {data.user.email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <Link href={"/dashboard/profile"}>
                    <DropdownMenuItem>
                      <BadgeCheck size={16} className="mr-2 text-green-600" />
                      Account Settings
                    </DropdownMenuItem>
                  </Link>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="  cursor-pointer bg-secondary hover:bg-primary "
                  onClick={handleLogout}
                >
                  <LogOut size={16} className="mr-2  " />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
