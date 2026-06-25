"use client";
import * as React from "react";
import { ArrowRight } from "lucide-react";
import { slides } from "./hero-slides";

export default function HeroSection() {
    const [current, setCurrent] = React.useState(0);
    const [animating, setAnimating] = React.useState(false);

    const timerRef = React.useRef<NodeJS.Timeout | null>(null);
    const animTimerRef = React.useRef<NodeJS.Timeout | null>(null);

    const clearTimers = React.useCallback(() => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        if (animTimerRef.current) {
            clearTimeout(animTimerRef.current);
            animTimerRef.current = null;
        }
    }, []);

    const goTo = React.useCallback((index: number) => {
        if (index === current || animating) return;

        clearTimers();
        setAnimating(true);

        animTimerRef.current = setTimeout(() => {
            setCurrent(index);
            setAnimating(false);
        }, 400);
    }, [current, animating, clearTimers]);

    React.useEffect(() => {
        // Setup auto-cycling timer: wait 5 seconds, then animate to the next slide
        timerRef.current = setTimeout(() => {
            setAnimating(true);
            animTimerRef.current = setTimeout(() => {
                setCurrent((prev) => (prev + 1) % slides.length);
                setAnimating(false);
            }, 400);
        }, 5000);

        return () => clearTimers();
    }, [current, clearTimers]);

    const slide = slides[current];

    return (
        <section className="bg-[#F5F3EF] min-h-screen flex items-stretch overflow-hidden relative font-serif">
            <div className="flex-[0_0_42%] flex flex-col justify-center pt-[72px] pr-[48px] pb-[72px] pl-[64px] z-[2]">
                <h1
                    className={`text-[clamp(28px,3.5vw,46px)] font-bold text-[#2C2C2A] leading-[1.2] mb-[24px] tracking-[-0.01em] transition-[opacity,transform] duration-400 ease-[ease] ${animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
                        }`}
                >
                    {slide.title}
                </h1>

                <p
                    className={`text-[15px] text-[#5F5E5A] leading-[1.75] mb-[40px] max-w-[340px] font-sans font-normal transition-opacity duration-400 ease-[ease] ${animating ? "opacity-0" : "opacity-100"
                        }`}
                >
                    {slide.description}
                </p>

                <a
                    href="#"
                    className="inline-flex items-center gap-[10px] py-[12px] px-[20px] border border-[#2C2C2A] bg-transparent text-[#2C2C2A] text-[14px] font-sans no-underline cursor-pointer w-fit tracking-[0.02em] transition-colors duration-200 hover:bg-[#2C2C2A] hover:text-[#F5F3EF]"
                >
                    Explore More
                    <ArrowRight size={16} />
                </a>

                {/* Dot Indicators */}
                <div className="flex gap-[10px] mt-[52px]">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            className={`h-[10px] p-0 border-none cursor-pointer transition-all duration-300 ease-[ease] ${i === current
                                ? "w-[28px] rounded-[5px] bg-[#2C2C2A]"
                                : "w-[10px] rounded-full bg-[#B4B2A9]"
                                }`}
                        />
                    ))}
                </div>
            </div>

            {/* Right: Image */}
            <div className="flex-1 relative overflow-hidden">
                {/* Gradient fade on left edge */}
                <div className="absolute left-0 top-0 bottom-0 w-[80px] bg-gradient-to-r from-[#F5F3EF] to-transparent z-[1]" />
                <img
                    key={slide.id}
                    src={slide.image}
                    alt={slide.title}
                    className={`absolute inset-0 w-full h-full object-cover object-[left_center] block z-0 transition-opacity duration-400 ease-[ease] ${animating ? "opacity-0" : "opacity-100"
                        }`}
                    onError={(e) => {
                        // Fallback placeholder if image not found
                        const target = e.currentTarget;
                        target.style.background = "#D3D1C7";
                        target.style.opacity = "1";
                        target.removeAttribute("src");
                    }}
                />
            </div>
        </section>
    );
}