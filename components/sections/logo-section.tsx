import React from "react";
import google from "../../app/google.webp";
import Image from "next/image";
import { motion } from "framer-motion";

export default function LogoSection() {
  const logos = [
    { name: "Docker", image: "/sociallogos/Docker.svg" },
    { name: "Google", image: "/sociallogos/Google.svg" },
    { name: "Instagram", image: "/sociallogos/Instagram.svg" },
    { name: "Microsoft", image: "/sociallogos/Microsoft.svg" },
    { name: "Netflix", image: "/sociallogos/Netflix.svg" },
    { name: "Spotify", image: "/sociallogos/Spotify.svg" },
  ];

  return (
    <section className="container px-4 mx-auto flex items-center justify-center py-12  flex-col space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center space-y-2 ">
        <h2 className=" text-2xl md:text-4xl font-bold ">
          Partnerships with Coveted <span className=" text-primary">Brands</span>
        </h2>
        <p className="text-base md:text-xl opacity-60">See what our customers have to say about their experience</p>
      </motion.div>
      
      <div className="w-full md:w-8/12  grid grid-cols-3 md:grid-cols-6 lf:grid-cols-6  gap-4 mx-auto">
        {logos.map(({ image, name }, index) => (
          <div
            key={index}
            className="border rounded-md overflow-hidden p-1 shadow-md">
            <Image
              src={google}
              alt="img"
              className=" rounded-lg overflow-hidden"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
