"use client";
import { Onest, Supermercado_One } from "next/font/google";
import { useState, useEffect } from "react";
import Link from "next/link";
import FrameCarousel from "@/app/components/FrameCarousel";
import DesignCarousel from "./DesignCarousel";
import { ChevronDown } from "lucide-react";

const supermercado = Supermercado_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Settings() {
  const [openStep, setOpenStep] = useState<number[]>([0]);
  const [isColor, setIsColor] = useState(false);

  const toggleStep = (step: number) => {
    setOpenStep((prev) =>
      prev.includes(step) ?
        prev.filter((s) => s !== step)
      : [...prev, step])
  }

  useEffect(() => {
    const accordion = document.getElementsByClassName("accordion");

    for (let i = 0; i < accordion.length; i++) {
      const item = accordion[i] as HTMLElement;

      item.addEventListener("click", function () {
        const panel = this.nextElementSibling as HTMLElement;
        if (panel.style.display === "block") {
          panel.style.display = "none";
        } else {
          panel.style.display = "block";
        }
      });
    }
  }, []);

  return (
    <div className="flex flex-col lg:flex-row justify-center items-start pt-5 pb-5 gap-10 ml-5 mr-5 max-h-screen overflow-y-auto">
      <div className="flex justify-center items-center p-2 border-[5px] border-[#eb2d4f] shadow-[8px_8px_0_rgba(235,45,79,0.75)] w-full lg:w-[60%] rounded-2xl">
        <div className="flex flex-col justify-center items-center p-5 border-[5px] border-black w-full rounded-xl">
          <h2 className={`${supermercado.className} text-5xl`}>
            Booth Settings
          </h2>
          <div className="border-2 w-[5%] mt-5 mb-5"></div>
          <div className="flex flex-col w-[70%]">
            <button onClick={() => toggleStep(1)}
              className={`${supermercado.className} flex accordion bg-[#eee] text-[#444] cursor-pointer p-4.5 w-full text-left text-2xl border-5 border-[#eb2d4f] rounded-2xl outline-none transition-all duration-300 justify-between`}
            >
              <span>Step 1: Choose color</span>
              <ChevronDown
                className={`transition-transform ${openStep.includes(1) ? "rotate-180" : ""}`}
                size={30}
              />
            </button>
            <div
              className={`${supermercado.className} panel bg-white  text-2xl `}
            >
              <div className="flex mt-3 p-2 gap-2 justify-center">
                <div className="border-2 w-[30%]">
                  <button
                    onClick={() => setIsColor(false)}
                    className={`w-full text-center ${isColor ? "text-black bg-white" : "text-gray-100 bg-black"}`}
                  >
                    Black and White
                  </button>
                </div>
                <div className="border-2 w-[30%]">
                  <button
                    onClick={() => setIsColor(true)}
                    className={`w-full text-center ${!isColor ? "text-black bg-white" : "text-gray-100 bg-black"}`}
                  >
                    Color
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="mb-3"></div>
          <div className="flex flex-col w-[70%]">
            <button onClick={() => toggleStep(2)}
              className={`${supermercado.className} flex accordion bg-[#eee] text-[#444] cursor-pointer p-4.5 w-full text-left text-2xl border-5 border-[#eb2d4f] rounded-2xl outline-none transition-all duration-300 justify-between`}
            >
              <span>Step 2: Choose Frame</span>
              <ChevronDown
                className={`transition-transform ${openStep.includes(2) ? "rotate-180" : ""}`}
                size={30}
              />
            </button>
            <div
              className={`${supermercado.className} panel bg-white hidden overflow-hidden text-2xl `}
            >
              <FrameCarousel />
            </div>
          </div>
          <div className="mb-3"></div>
          <div className="flex flex-col w-[70%]">
            <button onClick={() => toggleStep(3)}
              className={`${supermercado.className} flex accordion bg-[#eee] text-[#444] cursor-pointer p-4.5 w-full text-left text-2xl border-5 border-[#eb2d4f] rounded-2xl outline-none transition-all duration-300 justify-between`}
            >
              <span>Step 3: Choose Design</span>
              <ChevronDown
                className={`transition-transform ${openStep.includes(3) ? "rotate-180" : ""}`}
                size={30}
              />
            </button>
            <div
              className={`${supermercado.className} panel bg-white hidden overflow-hidden text-2xl `}
            >
              <DesignCarousel />
            </div>
          </div>
          <div className="mb-5"></div>
          <div className="flex gap-2">
            <div
              className={`${supermercado.className} bg-[#eee] text-2xl border-5 border-[#eb2d4f] rounded-2xl p-2 w-full text-center cursor-pointer transition-all duration-300 hover:bg-[#eb2d4f] hover:text-white`}
            >
              Submit Changes
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
