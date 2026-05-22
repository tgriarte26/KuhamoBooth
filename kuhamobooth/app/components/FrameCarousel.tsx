"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

export default function FrameCarousel() {
  const frames = [
    {
      name: "2x2 Frame",
      type: "2x2",
    },
    {
      name: "1x4 Strip",
      type: "1x4",
    },
  ];

  const [currentFrame, setCurrentFrame] = useState(0);
  const [selectedFrame, setSelectedFrame] = useState<string | null>(null);

  const nextFrame = () => {
    setCurrentFrame((prev) => (prev + 1) % frames.length);
  };

  const prevFrame = () => {
    setCurrentFrame((prev) =>
      prev === 0 ? frames.length - 1 : prev - 1
    );
  };

  const renderFrame = (type: string) => {
    const slots = 4;

    if (type === "2x2") {
      return (
        <div className="grid grid-cols-2 gap-1.5">
          {Array.from({ length: slots }).map((_, i) => (
            <div
              key={i}
              className="aspect-[2/3] border border-dashed border-black/20 bg-gray-50 flex items-center justify-center rounded-md"
            >
              <span className="text-[8px] text-black/20">
                {i + 1}
              </span>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-1.5">
        {Array.from({ length: slots }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/1] border border-dashed border-black/20 bg-gray-50 flex items-center justify-center rounded-md"
          >
            <span className="text-[8px] text-black/20">
              {i + 1}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const current = frames[currentFrame];

  return (
    <div className="flex justify-center items-center m-5">
      <div className="relative w-60">

        <div className="bg-white shadow-lg border border-black/10 p-2 rounded-2xl">
          <div className="p-1">
            {renderFrame(current.type)}
          </div>

          <div className="mt-2 text-center text-[10px] text-black/40">
            {current.name}
          </div>
        </div>

        <div className="flex justify-between items-center mt-3">
          <button
            onClick={prevFrame}
            className="p-1.5 rounded-full bg-black/10 hover:bg-black/20 transition"
          >
            <ChevronLeft className="text-black w-4 h-4" />
          </button>

          <h2 className="text-black text-sm font-medium">
            {current.name}
          </h2>

          <button
            onClick={nextFrame}
            className="p-1.5 rounded-full bg-black/10 hover:bg-black/20 transition"
          >
            <ChevronRight className="text-black w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-2">
          {frames.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                currentFrame === index ? "bg-black w-4" : "bg-black/30"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setSelectedFrame(current.name)}
          className={`w-full mt-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            selectedFrame === current.name
              ? "bg-black text-white"
              : "bg-black/90 hover:bg-black text-white"
          }`}
        >
          {selectedFrame === current.name ? (
            <>
              <Check className="w-4 h-4" />
              Selected
            </>
          ) : (
            "Select Frame"
          )}
        </button>

      </div>
    </div>
  );
}