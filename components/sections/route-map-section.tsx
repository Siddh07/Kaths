"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation2 } from "lucide-react";
import Image from "next/image";
<<<<<<< HEAD
import nepalmap from "../../app/nepal-map-map-of-nepal-removebg-preview.webp";
=======
import nepalmap from "../../app/nepal-map-map-of-nepal-removebg-preview.webp"; 
>>>>>>> 03007620da6bed5610d66a0a8533d7ca750135cd

export function RouteMapSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 ">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 space-y-4 lg:w-7/12 mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold">
            Our distribution network <span className=" text-primary">across Nepal</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">We deliver to all major cities in Nepal. Check out our route map below.</p>
        </motion.div>

        <div className="relative bg-gray-50 p-2 md:p-4 border border-primary/20 rounded-2xl  ">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="rounded-2xl overflow-hidden bg-white border border-gray-100/50   ">
            <div className="relative ">
              <Image
                src={nepalmap}
                alt="Kathmandu Valley Map"
                className=" object-contain md:h-[70vh]  w-full"
              />

              {/* Kathmandu Point */}
                   
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute top-96 left-1/2">
                <div className="relative">
                  <MapPin className="h-6 w-6 text-primary" />
                  <span className="absolute top-1 right-1 h-3 w-3 bg-primary rounded-full animate-ping" />
                </div>
              </motion.div>

              {/* Lalitpur Point */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.7 }}
                className="absolute top-2/3 left-1/2 transform translate-x-8">
                <div className="relative">
                  <MapPin className="h-6 w-6 text-primary" />
                  <span className="absolute top-1 right-1 h-3 w-3 bg-primary rounded-full animate-ping" />
                </div>
              </motion.div>

              {/* Bhaktapur Point */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.9 }}
                className="absolute top-1/2 right-1/3">
                <div className="relative">
                  <MapPin className="h-6 w-6 text-primary" />
                  <span className="absolute top-1 right-1 h-3 w-3 bg-primary rounded-full animate-ping" />
                </div>
              </motion.div>

              {/* Moving Delivery Icon */}
              <motion.div
                initial={{ x: "25%", y: "35%" }}
                animate={{ x: "65%", y: "50%" }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "linear",
                }}
                className="absolute">
                <Navigation2 className="h-8 w-8 text-primary animate-pulse" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
