"use client"
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function FrameCarousel() {
  const frames = [
    {
      name: "2x2",
      image:
        "/twobytwo.png",
    },
    {
      name: "Vintage",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Polaroid",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const [currentFrame, setCurrentFrame] = useState(0);

  const nextFrame = () => {
    setCurrentFrame((prev) => (prev + 1) % frames.length);
  };

  const prevFrame = () => {
    setCurrentFrame((prev) => (prev === 0) ? frames.length - 1 : prev - 1)
  }

  return (
    <div className="flex justify-center items-center m-5">
      <div className="relative w-87.5 rounded-3xl border-2 border-white/20 bg-red-500 p-4">
        <img src={frames[currentFrame].image} alt={frames[currentFrame].name} className="w-full h-100 object-cover rounded-2xl" />
        
        <div className="flex justify-between items-center mt-4">
          <button onClick={prevFrame} className="p-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 transition">
            <ChevronLeft className="text-white" />
          </button>

          <h2 className="text-white text-2xl font-semibold">
            {frames[currentFrame].name}
          </h2>

          <button onClick={nextFrame} className="p-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 transition">
            <ChevronRight className="text-white" />
          </button>
        </div>
        <div className="flex justify-center gap-2 mt-2">
          {frames.map((_, index) => (
            <div key={index} className={`h-2 w-2 rounded-full transition-all ${currentFrame === index ? "bg-white w-6" : "bg-white/40"}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}