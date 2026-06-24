"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import logo from "@/public/logo/logo-removebg.png";
import MobileSidebar from "../sections/mobile-sidebar";
import { getCategories } from "@/actions/category";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

export function Navigation() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [categories, setCategories] = useState<{ name: string; slug: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const pathname = usePathname();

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
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-secondary via-white to-secondary z-50 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-2">
          {/* Logo */}
          <Link href="/" prefetch={true} className="flex items-center space-x-2">
            <Image
              src={logo}
              alt="Logo"
              height={100}
              width={100}
              className="h-12 w-12 md:h-16 md:w-20"
              priority
            />
          </Link>

          {/* Brand Name */}
          <div className="hidden xl:block text-center">
            <p className="text-primary/60 font-twcen font-bold text-xl">
              CASHMERE HOUSE OF NEPAL
            </p>
            <span className="text-primary/40 font-twcen font-bold">
              Leading manufacturer and exporter of cashmere products
            </span>
          </div>

          <div className="hidden xl:flex items-center space-x-8">
            {NAV_LINKS.map((link, index) => {
              if (index === 3) {
                return (
                  <div key="categories" className="relative group">
                    <button className="text-primary/60 uppercase font-twcen text-xl font-medium transition-colors">
                      Categories
                    </button>
                    <div className="absolute top-full left-0 mt-2 w-48 shadow-lg rounded-md bg-secondary text-primary/60  group-hover:opacity-100 invisible group-hover:visible transition-all">
                      {loading && <p className="p-2 text-gray-500">Loading...</p>}
                      {error && <p className="p-2 text-red-500">Failed to load</p>}
                      {!loading && !error && categories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/categories/${cat.slug}`}
                          className="block px-4 py-2 font-twcen text-gray-700 hover:bg-gray-50"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  prefetch={true}
                  href={link.href}
                  className={`${
                    isActive ? "text-primary font-twcen text-lg font-bold" : "text-primary/60 font-twcen text-lg"
                  } uppercase transition-colors`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu */}
          <div className="block xl:hidden">
            <MobileSidebar />
          </div>
        </div>
      </div>
    </nav>
  );
}
