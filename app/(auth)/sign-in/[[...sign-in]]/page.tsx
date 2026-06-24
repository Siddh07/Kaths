import { SignIn } from "@clerk/nextjs";
import Image from "next/image";
import dummyimage from "@/public/page-picture/scarf.webp";

export default function Page() {
  return (
    <div className="relative h-screen w-full bg-green-50">
      <Image
        className="absolute inset-0  w-full "
        src={dummyimage}
        alt="Background image"
        priority
        layout="fill"
        objectFit="cover"
        objectPosition="center"
      />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <SignIn />
      </div>
    </div>
  );
}
