"use client"

import Image from "next/image"
import { Home } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function PageHeader({ image }: { image: any }) {
  const pathname = usePathname()

  const generateBreadcrumbs = () => {
    if (pathname === "/") {
      return []
    }

    const segments = pathname.split("/").filter(Boolean)

    return segments.map((segment, index) => {
      const href = `/${segments.slice(0, index + 1).join("/")}`

      const label = segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())

      return { label, href }
    })
  }

  const breadcrumbItems = generateBreadcrumbs()

  return (
    <div className="container mx-auto relative mb-6 md:mb-8 h-32 md:h-full ">
      <Image
        src={image || "/placeholder.svg"}
        alt="Alashan Cashmere banner"
        className="w-full h-full object-cover"
        height={500}
        width={500}
        priority={true}
        quality={100}
      />
    </div>
  )
}
