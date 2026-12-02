import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    image: "/assets/dummy-data/hero-bg/hero-bg1.webp",
    titleLine1: "MAKE EVERY",
    titleLine2: "MOMENT SHINE",
    description:
      "Beautifully crafted rings designed to celebrate your unique style and unforgettable moments.",
    buttonText: "EXPLORE RINGS",
    link: "/category/rings",
  },
  {
    id: 2,
    image: "/assets/dummy-data/hero-bg/hero-bg2.webp",
    titleLine1: "A SPARK OF",
    titleLine2: "SOMETHING SPECIAL",
    description:
      "Make every moment meaningful with beautifully designed pendants that speak from the heart.",
    buttonText: "SHOP PENDANTS",
    link: "/category/pendants",
  },
  {
    id: 3,
    image: "/assets/dummy-data/hero-bg/hero-bg3.webp",
    titleLine1: "GRACE THAT",
    titleLine2: "SHINES FOREVER",
    description:
      "Elevate your elegance with exquisite necklaces that make every occasion unforgettable.",
    buttonText: "DISCOVER NECKLACES",
    link: "/category/necklaces",
  },
  {
    id: 4,
    image: "/assets/dummy-data/hero-bg/hero-bg4.webp",
    titleLine1: "ELEGANCE IN",
    titleLine2: "EVERY DETAIL",
    description:
      "Discover earrings that add a touch of sophistication and sparkle to every moment.",
    buttonText: "EXPLORE EARRINGS",
    link: "/category/earrings",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef(null);
  const touchEndXRef = useRef(null);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  // Autoplay timer (5.5 seconds per slide, pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5500);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchEndXRef.current = null;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null)
      return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    if (distance > 50) {
      nextSlide();
    } else if (distance < -50) {
      prevSlide();
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  return (
    <section
      className="relative w-full overflow-hidden select-none bg-[#09414d] min-h-[480px] sm:min-h-[520px] md:h-[560px] lg:h-[620px] xl:h-[700px] 2xl:h-[780px] 3xl:h-[820px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Hero Carousel"
    >
      {/* Slides */}
      {slides.map((slide, index) => {
        const isActive = index === current;

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive
                ? "opacity-100 z-10 pointer-events-auto"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image with subtle cinematic zoom animation */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className={`w-full h-full object-cover object-center transform transition-transform duration-[7000ms] ease-out ${
                  isActive ? "scale-100" : "scale-105"
                }`}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>

            {/* Subtle dark gradient overlay for mobile readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#042831]/80 via-[#042831]/25 to-transparent md:hidden pointer-events-none" />

            {/* Content Container positioned on right side */}
            <div className="container mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 h-full relative z-20 flex items-center justify-end">
              <div className="w-full md:w-[54%] lg:w-[50%] xl:w-[48%] 2xl:w-[46%] flex flex-col items-center text-center text-white py-12 md:py-0">
                {isActive && (
                  <>
                    {/* Animated Heading (Two Lines) */}
                    <h1
                      key={`title-${current}`}
                      className="font-bellefair text-[28px] sm:text-[36px] md:text-[42px] lg:text-[50px] xl:text-[60px] 2xl:text-[68px] leading-[1.12] text-white uppercase tracking-wider mb-3 sm:mb-4 lg:mb-5 max-w-[650px] animate-hero-fade-in-up"
                    >
                      <span className="block whitespace-nowrap">
                        {slide.titleLine1}
                      </span>
                      <span className="block whitespace-nowrap">
                        {slide.titleLine2}
                      </span>
                    </h1>

                    {/* Animated Subtitle */}
                    <p
                      key={`desc-${current}`}
                      className="text-white/90 font-light text-[13px] sm:text-[14px] md:text-[15px] lg:text-[17px] xl:text-[18px] leading-relaxed max-w-[460px] mb-6 sm:mb-7 lg:mb-8 animate-hero-fade-in-up animation-delay-150"
                    >
                      {slide.description}
                    </p>

                    {/* Animated CTA Button */}
                    <Link
                      key={`btn-${current}`}
                      to={slide.link}
                      className="btn-luxury inline-block bg-white text-[#0C758C] hover:bg-[#0C758C] hover:text-white border-2 border-white font-semibold text-[12px] sm:text-[13px] md:text-[14px] xl:text-[15px] tracking-[0.2em] uppercase px-8 sm:px-10 py-3 sm:py-3.5 shadow-lg cursor-pointer animate-hero-fade-in-up animation-delay-300"
                    >
                      {slide.buttonText}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Prev Navigation Arrow (hidden on mobile) */}
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="btn-icon-hover hidden md:flex absolute left-3 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/40 bg-black/20 hover:bg-white text-white hover:text-[#0C758C] backdrop-blur-sm items-center justify-center shadow-lg cursor-pointer group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:-translate-x-0.5 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* Next Navigation Arrow (hidden on mobile) */}
      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="btn-icon-hover hidden md:flex absolute right-3 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/40 bg-black/20 hover:bg-white text-white hover:text-[#0C758C] backdrop-blur-sm items-center justify-center shadow-lg cursor-pointer group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:translate-x-0.5 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 sm:gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`transition-all duration-500 rounded-full h-2 sm:h-2.5 cursor-pointer ${
              idx === current
                ? "w-8 sm:w-10 bg-white shadow-md"
                : "w-2 sm:w-2.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
