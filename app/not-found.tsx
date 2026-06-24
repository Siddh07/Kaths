import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import logo from "@/public/logo/logo.jpg";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4 opacity-90">
      <Image
        src={logo}
        alt="logo"
        width={100}
        height={100}
      />
      <h1 className="text-3xl font-bold">Not Found</h1>
      <p>Looks like this page doesn&apos;t exist.</p>
      <Link href="/">
        <Button className="text-white">
          <ArrowLeft />
          Go back to home
        </Button>
      </Link>
    </div>
  );
}
