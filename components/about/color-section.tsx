import Image from "next/image";
import React from "react";

export default function ColorSection() {
  return (
    <div className="space-y-4 mb-6 md:mb-12">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold font-twcen text-primary mb-2 md:mb-4">
          {" "}
          Colour Reference{" "}
        </h2>
        <p className="text-xl font-twcen">
          Normally we use Pantone colour book TPX for colour shade also we work
          others shade which is our customers provide us. All products are
          handmade so the colour looks slightly different 5 to 10% as colour
          shade. Also it is effect room and sun light too. Frist we approve the
          sample and start production.
        </p>
      </div>
      <div className="py-4 space-y-2 md:px-44 ">
        <Image
          src="/page-picture/panton-color-2.webp"
          alt="color pallte"
          height={100}
          width={100}
          className="h-[600] w-[600px]"
        />
        <div className=" md:pl-24 md:text-xl">
          <p>PANTONE COLOUR TPX </p>
        </div>
      </div>

      <div className="space-y-4 px-4 md:px-44">
        <div className=" flex items-center justify-center md:text-xl">
          <p> NEELAM COLOUR</p>
        </div>
        <div>
          <Image
            src="/colors/1.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/2.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/3.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/4.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/5.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/6.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/7.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/8.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/9.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/10.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/11.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/12.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/13.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
          <Image
            src="/colors/14.png"
            alt="color"
            height={100}
            width={100}
            className="h-full w-full"
          />
        </div>
      </div>
    </div>
  );
}
