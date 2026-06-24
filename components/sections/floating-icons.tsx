"use client";

import { motion } from "framer-motion";
import { Package, Truck, MapPin, Clock, Shield, Users } from "lucide-react";

const icons = [Package, Truck, MapPin, Clock, Shield, Users];

export function FloatingIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((Icon, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 100 }}
          animate={{ 
            opacity: [0, 1, 1, 0],
            y: [-50, -100, -150, -200],
            x: Math.sin(index) * 50
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay: index * 2,
            ease: "linear"
          }}
          className="absolute"
          style={{
            left: `${(index * 20) + 10}%`,
            top: "100%"
          }}
        >
          <Icon className="w-6 h-6 text-primary/20" />
        </motion.div>
      ))}
    </div>
  );
}