"use client"

import Image from "next/image"
import { Home } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function PageHeaderMinime({ image }: { image: any }) {
  const pathname = usePathname()

  // Generate breadcrumb items from URL path
  const generateBreadcrumbs = () => {
    // Skip generating breadcrumbs if we're on the home page
    if (pathname === "/") {
      return []
    }

    // Split the pathname into segments and remove empty segments
    const segments = pathname.split("/").filter(Boolean)

    // Generate breadcrumb items with proper paths
    return segments.map((segment, index) => {
      // Build the href for this breadcrumb item
      const href = `/${segments.slice(0, index + 1).join("/")}`

      // Format the label to be more readable (capitalize first letter, replace hyphens with spaces)
      const label = segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())

      return { label, href }
    })
  }

  const breadcrumbItems = generateBreadcrumbs()

  return (
    <div className="relative mb-6 md:mb-12">
      <Image
        src={image || "/placeholder.svg"}
        alt="Alashan Cashmere banner"
        className="w-full md:h-[40vh] object-cover"
        height={500}
        width={500}
        priority={true}
        quality={50}
      />

      {/* Dynamic Breadcrumb Overlay */}
      {breadcrumbItems.length > 0 && (
        <div className="absolute bottom-4 left-0 right-0">
          <nav aria-label="Breadcrumb" className="flex container mx-auto items-center space-x-2 text-[#7CAB86] px-4 py-2 w-full font-medium">
            <Link prefetch href="/" className="flex items-center ">
              <Home className="h-4 w-4 mr-1" />
              <span>Home</span>
            </Link>

            {breadcrumbItems.map((item, index) => (
              <div key={item.href} className="flex items-center">
                <span className="mx-2 ">&gt;</span>
                {index === breadcrumbItems.length - 1 ? (
                  <span className="">{item.label}</span>
                ) : (
                  <Link prefetch href={item.href} className="">
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </div>
  )
}
