import { useState, useEffect, useRef } from "react";
import img1desktop from "../assets/hero-img1.webp";
import img2desktop from "../assets/hero-img2.webp";
import img3desktop from "../assets/hero-img3.webp";
import { FaPlay } from "react-icons/fa6";
import { FaPause } from "react-icons/fa6";
import { FaChevronLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa6";

const Hero = () => {
  const slides = [
    {
      image_desktop: img1desktop,
    },
    {
      image_desktop: img2desktop,
    },
    {
      image_desktop: img3desktop,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0); // 0 to 100%
  const intervalRef = useRef(null);
  const progressIntervalRef = useRef(null);

  // Auto-play logic
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
        setProgress(0); // reset progress when slide changes
      }, 5000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, slides.length]);

  // Progress animation (every 10ms → 5000ms = 5s)
  useEffect(() => {
    if (isPlaying) {
      progressIntervalRef.current = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 100 / 500; // 500 steps = 5s / 10ms
          return next >= 100 ? 0 : next;
        });
      }, 10);
    } else {
      clearInterval(progressIntervalRef.current);
    }

    return () => clearInterval(progressIntervalRef.current);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      setProgress(0); // Reset when resuming
    }
  };

  // Calculate stroke-dasharray for SVG circle
  const radius = 18; // half of 36px diameter
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-full max-w-full overflow-hidden h-[650px]">
      {/* Slider Wrapper */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="min-w-full h-full bg-cover bg-center flex items-center justify-center text-white text-center px-4"
            style={{ backgroundImage: `url(${slide.image_desktop})` }}
          ></div>
        ))}
      </div>

      {/* Control Buttons (Bottom Right) */}
      <div className="absolute bottom-6 right-6 flex gap-3 z-10">
        <button
          onClick={togglePlayPause}
          className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center text-white transition relative"
          aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
        >
          {/* SVG Progress Ring */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 36 36"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="18"
              cy="18"
              r="18"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className={`transition-all duration-10 ease-linear ${
                isPlaying ? "opacity-70" : "opacity-30"
              }`}
            />
          </svg>
          {/* Icon */}

          {isPlaying ? (
            <FaPause className="text-2xl" />
          ) : (
            <FaPlay className="text-2xl" />
          )}
        </button>

        <button
          onClick={prevSlide}
          className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-white transition"
          aria-label="Previous slide"
        >
          <FaChevronLeft className="text-2xl" />
        </button>
        <button
          onClick={nextSlide}
          className="w-10 h-10 rounded-full border-2 flex items-center justify-center text-white transition"
          aria-label="Next slide"
        >
          <FaChevronRight className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default Hero;
