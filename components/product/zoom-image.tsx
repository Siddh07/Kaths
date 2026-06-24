
"use client";
import Image from "next/image";
import { useState, useRef, useCallback, useEffect } from "react";


export function ZoomableImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [showLens, setShowLens] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(2);
  const [lensPosition, setLensPosition] = useState({ x: 0, y: 0 });
  const [backgroundPosition, setBackgroundPosition] = useState({ x: 0, y: 0 });
  const [lensSize, setLensSize] = useState(225);
  const containerRef = useRef<HTMLDivElement>(null);

  // Set responsive lens size
  useEffect(() => {
    const updateLensSize = () => {
      setLensSize(window.innerWidth < 768 ? 150 : 250);
    };
    
    updateLensSize();
    window.addEventListener("resize", updateLensSize);
    return () => window.removeEventListener("resize", updateLensSize);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const { left, top, width, height } = containerRef.current.getBoundingClientRect();

    // Mouse position relative to container
    const mouseX = e.clientX - left;
    const mouseY = e.clientY - top;

    // Lens position (centered on cursor)
    const lensX = mouseX - lensSize / 2;
    const lensY = mouseY - lensSize / 2;

    // Background position for zoomed image inside lens
    const bgX = (mouseX / width) * 100;
    const bgY = (mouseY / height) * 100;

    setLensPosition({ x: lensX, y: lensY });
    setBackgroundPosition({ x: bgX, y: bgY });
  }, [lensSize]);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    
    // Mouse position relative to container
    const mouseX = touch.clientX - left;
    const mouseY = touch.clientY - top;

    // Lens position (centered on cursor)
    const lensX = mouseX - lensSize / 2;
    const lensY = mouseY - lensSize / 2;

    // Background position for zoomed image inside lens
    const bgX = (mouseX / width) * 100;
    const bgY = (mouseY / height) * 100;

    setLensPosition({ x: lensX, y: lensY });
    setBackgroundPosition({ x: bgX, y: bgY });
  }, [lensSize]);

  const handleZoomClick = () => {
    setZoomLevel((prev) => (prev >= 5 ? 2 : prev + 1));
  };

  const handleMouseEnter = () => setShowLens(true);
  const handleMouseLeave = () => setShowLens(false);
  
  const handleTouchStart = () => setShowLens(true);
  const handleTouchEnd = () => setShowLens(false);

  return (
    <div
      ref={containerRef}
      className={`relative w-full max-w-[500px] h-[400px] md:h-[550px] rounded-lg overflow-hidden border bg-gray-50 cursor-crosshair ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={handleZoomClick}
    >
      {/* Base Image */}
      <Image
        src={src}
        alt={alt}
        fill
        className="w-full h-full object-cover pointer-events-none"
        draggable={false}
      />

      {/* Zoom Lens */}
      {showLens && (
        <div
          className="absolute pointer-events-none rounded-full border-4 border-white shadow-xl"
          style={{
            width: lensSize,
            height: lensSize,
            left: lensPosition.x,
            top: lensPosition.y,
            backgroundImage: `url(${src})`,
            backgroundSize: `${zoomLevel * 100}%`,
            backgroundPosition: `${backgroundPosition.x}% ${backgroundPosition.y}%`,
            backgroundRepeat: "no-repeat",
          }}
        />
      )}

  
    </div>
  );
}



