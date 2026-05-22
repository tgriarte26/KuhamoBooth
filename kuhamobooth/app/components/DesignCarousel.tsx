"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

export default function DesignCarousel() {
const designs = [
  {
    name: "Classic 2x2",
    type: "2x2",
    bg: "bg-white",
    accent: "border-black/10",
  },
  {
    name: "Pink Pop",
    type: "2x2",
    bg: "bg-pink-100",
    accent: "border-pink-300",
  },
  {
    name: "Vintage Film",
    type: "2x2",
    bg: "bg-[#f5e6cc]",
    accent: "border-[#b08968]",
  },
  {
    name: "Dark Mode",
    type: "2x2",
    bg: "bg-zinc-900",
    accent: "border-zinc-700",
  },
];

  const [currentDesign, setCurrentDesign] = useState(0);
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null);

  const nextDesign = () => {
    setCurrentDesign((prev) => (prev + 1) % designs.length);
  };

  const prevDesign = () => {
    setCurrentDesign((prev) =>
      prev === 0 ? designs.length - 1 : prev - 1
    );
  };

  const renderDesign = (design: any) => {
  const slots = 4;

  return (
    <div
      className={`grid grid-cols-2 gap-1.5 p-2 rounded-xl ${design.bg} border ${design.accent}`}
    >
      {Array.from({ length: slots }).map((_, i) => (
        <div
          key={i}
          className="aspect-[2/3] rounded-md border border-dashed border-black/20 bg-white/70 flex items-center justify-center overflow-hidden"
        >
          <span className="text-[8px] text-black/30 font-medium">
            PHOTO {i + 1}
          </span>
        </div>
      ))}
    </div>
  );
};

  const current = designs[currentDesign];

  return (
    <div className="flex justify-center items-center m-5">
      <div className="relative w-60">

        <div className="bg-white shadow-lg border border-black/10 p-2 rounded-2xl">
          <div className="p-1">
            {renderDesign(current)}
          </div>

          <div className="mt-2 text-center text-[10px] text-black/40">
            {current.name}
          </div>
        </div>

        <div className="flex justify-between items-center mt-3">
          <button
            onClick={prevDesign}
            className="p-1.5 rounded-full bg-black/10 hover:bg-black/20 transition"
          >
            <ChevronLeft className="text-black w-4 h-4" />
          </button>

          <h2 className="text-black text-sm font-medium">
            {current.name}
          </h2>

          <button
            onClick={nextDesign}
            className="p-1.5 rounded-full bg-black/10 hover:bg-black/20 transition"
          >
            <ChevronRight className="text-black w-4 h-4" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-2">
          {designs.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                currentDesign === index ? "bg-black w-4" : "bg-black/30"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setSelectedDesign(current.name)}
          className={`w-full mt-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            selectedDesign === current.name
              ? "bg-black text-white"
              : "bg-black/90 hover:bg-black text-white"
          }`}
        >
          {selectedDesign === current.name ? (
            <>
              <Check className="w-4 h-4" />
              Selected
            </>
          ) : (
            "Select Design"
          )}
        </button>

      </div>
    </div>
  );
}