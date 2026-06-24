import React from "react";
import { Bike, Car, Truck, MapPin, Package } from "lucide-react";

const vehicles = [
  {
    icon: Bike,
    delay: "0s",
    top: "20%",
    size: "h-8 w-8",
    color: "#4ADE80",
  },
  {
    icon: Car,
    delay: "2s",
    top: "50%",
    size: "h-10 w-10",
    color: "#60A5FA",
  },
  {
    icon: Truck,
    delay: "4s",
    top: "80%",
    size: "h-12 w-12",
    color: "#F472B6",
  },
];

const locations = [
  { top: "15%", left: "20%", label: "Pickup Hub" },
  { top: "45%", left: "30%", label: "Distribution Center" },
  { top: "75%", left: "25%", label: "Local Warehouse" },
  { top: "20%", left: "80%", label: "Delivery Zone A" },
  { top: "50%", left: "75%", label: "Delivery Zone B" },
  { top: "80%", left: "85%", label: "Delivery Zone C" },
];

export default function DeliveryAnimation() {
  return (
    <div className="relative h-[600px] w-full overflow-hidden border rounded-2xl ">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 h-full">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="border-r border-white/10"
            />
          ))}
        </div>
      </div>

      {/* Routes/Roads */}
      {vehicles.map((vehicle, index) => (
        <div
          key={`route-${index}`}
          className="absolute w-full"
          style={{ top: vehicle.top }}>
          {/* Main Road */}
          <div className="absolute h-12 w-full bg-gray-700/50 backdrop-blur-sm">
            {/* Road Markings */}
            <div className="absolute top-1/2 h-[2px] w-full">
              <div className="relative h-full">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute h-full w-8 bg-yellow-400/50"
                    style={{ left: `${i * 10}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Moving Vehicle */}
          <div
            className="absolute animate-vehicle"
            style={{
              top: "0px",
              animationDelay: vehicle.delay,
            }}>
            <div className="relative">
              <vehicle.icon
                className={`${vehicle.size} transition-all`}
                style={{ color: vehicle.color }}
              />
              {/* Package indicator */}
              <Package
                className="absolute -top-2 -right-2 h-4 w-4"
                style={{ color: vehicle.color }}
              />
            </div>
          </div>
        </div>
      ))}

      {/* Location Markers */}
      {locations.map((loc, index) => (
        <div
          key={`location-${index}`}
          className="absolute group"
          style={{ top: loc.top, left: loc.left }}>
          <div className="relative">
            <MapPin className="text-red-500 h-6 w-6 animate-bounce" />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white whitespace-nowrap">{loc.label}</div>
          </div>
          {/* Pulse Effect */}
          <div className="absolute -inset-2 animate-ping rounded-full bg-red-500/20" />
        </div>
      ))}
    </div>
  );
}
