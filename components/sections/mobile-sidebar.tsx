"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  File,
  FileIcon as FileUser,
  Grid2x2,
  Home,
  Menu,
  Palette,
  ChevronRight,
  ChevronDown,
  RectangleHorizontal,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import SocialLinks from "./social-links";
import Image from "next/image";
import { getCategories } from "@/actions/category";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [categories, setCategories] = useState<
    { name: string; slug: string }[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const navigations = [
    {
      name: "Home",
      href: "/",
      icon: <Home size={18} className="text-blue-600" />,
    },
    {
      name: "New Arrivals",
      href: "/new-arrivals",
      icon: <RectangleHorizontal size={18}/>,
    },
    {
      name: "Products",
      href: "/products",
      icon: <Boxes size={18} className="text-red-600" />,
    },
    {
      name: "Categories",
      href: "#", // dropdown
      icon: <Grid2x2 size={18} className="text-yellow-600" />,
      isDropdown: true,
    },
    {
      name: "About",
      href: "/about",
      icon: <File size={18} className="text-green-600" />,
    },
    {
      name: "Contact",
      href: "/contact-us",
      icon: <FileUser size={18} className="text-pink-600" />,
    },
  ];

  const handleLinkClick = () => {
    setOpen(false);
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getCategories();
        if (res.error || !res.data) {
          setError(true);
        } else {
          setCategories(res.data);
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button title="Menu">
          <Menu size={24} className="text-primary" />
          {/* asdfg */}
        </button>
      </SheetTrigger>

      <SheetContent className="bg-white border-l-0 overflow-x-hidden">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-center">
            <Link href="/" onClick={handleLinkClick}>
              <Image
                src={"/logo/logo-removebg.png"}
                alt="Logo"
                height={100}
                width={100}
              />
            </Link>
          </SheetTitle>

          <SheetDescription>
            {/* Branding */}
            <div className="text-center">
              <p className="text-primary/60 font-bold font-twcen">
                CASHMERE HOUSE OF NEPAL
              </p>
              <span className="text-primary/40 font-bold text-sm font-twcen">
                Leading manufacturer and exporter of cashmere products
              </span>
            </div>

            {/* Main Navigation */}
            <div className="flex flex-col gap-3 text-base mt-8 h-72 overflow-y-auto">
              {navigations.map((nav, i) => {
                const isActive = pathname === nav.href;

                // If "Categories" — handle dropdown
                if (nav.isDropdown) {
                  return (
                    <div key={i}>
                      <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className={`flex items-center justify-between w-full text-lg font-twcen px-3 py-1 rounded-md transition ${
                          dropdownOpen
                            ? "bg-primary text-white"
                            : "text-black hover:bg-gray-100"
                        }`}
                      >
                        <div className=" flex items-center gap-2">
                          {nav.icon}

                          <span>{nav.name}</span>
                        </div>
                        <ChevronDown size={18} className="text-primary" />
                      </button>

                      {/* Subcategories */}
                      {dropdownOpen && (
                        <div className="ml-6 mt-2 space-y-2">
                          {loading && (
                            <p className="text-sm text-gray-500">Loading...</p>
                          )}
                          {error && (
                            <p className="text-sm text-red-500">
                              Failed to load
                            </p>
                          )}

                          {!loading &&
                            !error &&
                            categories.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/categories/${cat.slug}`}
                                onClick={handleLinkClick}
                              >
                                <div
                                  className={`flex items-center justify-between text-base py-1 px-2 rounded-md transition-all ${
                                    pathname === `/categories/${cat.slug}`
                                      ? "bg-primary/10 text-primary font-semibold"
                                      : "text-gray-700"
                                  }`}
                                >
                                  <span className="font-twcen">{cat.name}</span>

                                  <ChevronRight
                                    size={18}
                                    className="text-primary"
                                  />
                                </div>
                              </Link>
                            ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link href={nav.href} key={i} onClick={handleLinkClick}>
                    <span
                      className={`flex items-center gap-2 w-full text-lg font-twcen px-3 py-1 rounded-md transition ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-black hover:bg-gray-100"
                      }`}
                    >
                      {nav.icon}

                      <span>{nav.name}</span>
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Footer */}
            <div className="absolute bottom-2 left-0 flex flex-col gap-2 items-center justify-center opacity-80 text-center w-full">
              <Link href="mailto:nehicus@gmail.com" onClick={handleLinkClick}>
                <span>nehicus@gmail.com</span>
              </Link>

              <span>
                <a
                  href="https://www.cashmerehouseofnepal.com.np/"
                  className=" text-sm flex flex-wrap"
                >
                  cashmerehouseofnepal.com.np
                </a>
                {new Date().getFullYear()}
              </span>

              <div className="flex items-center gap-1 text-xs justify-center">
                <Link
                  href="tel:+9779851030301"
                  className="cursor-pointer"
                  onClick={handleLinkClick}
                >
                  +977 9851030301
                </Link>
                |{" "}
                <Link
                  href="tel:+9779851030301"
                  className="cursor-pointer"
                  onClick={handleLinkClick}
                >
                  +977 9851030301
                </Link>
              </div>

              <SocialLinks />
            </div>
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}
