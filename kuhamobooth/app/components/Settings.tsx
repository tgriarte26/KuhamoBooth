"use client";
import { Onest, Supermercado_One } from "next/font/google";
import { useState, useEffect } from "react";
import Link from "next/link";
import FrameCarousel from "@/app/components/FrameCarousel";

const supermercado = Supermercado_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Settings() {
  const [isActive, setIsActive] = useState(false);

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
    <div className="flex justify-center items-center pt-5 pb-5 gap-10 ml-5 mr-5">
      <div className="flex justify-center items-center p-2 border-[5px] border-[#eb2d4f] shadow-[8px_8px_0_rgba(235,45,79,0.75)] w-[80%] rounded-2xl">
        <div className="flex flex-col justify-center items-center p-5 border-[5px] border-black w-full rounded-xl">
          <h2 className={`${supermercado.className} text-5xl`}>Settings</h2>
          <div className="border-2 w-[5%] mt-5 mb-5"></div>
          <div className="flex flex-col w-[70%]">
            <button
              className={`${supermercado.className} accordion bg-[#eee] text-[#444] cursor-pointer p-4.5 w-full text-left text-2xl border-5 outline-none transition-all duration-300`}
            >
              Step 1: Choose color
            </button>
            <div
              className={`${supermercado.className} panel bg-white  text-2xl `}
            >
              <div className="flex mt-3 p-2 gap-2 justify-center">
                <div className="border-2 w-[30%]">
                  <button onClick={() => setIsActive(false)} className={`w-full text-center ${ isActive ? "text-black bg-white" : "text-gray-100 bg-black"}`}>Black and White</button>
                </div>
                <div className="border-2 w-[30%]">
                  <button onClick={() => setIsActive(true)} className={`w-full text-center ${ !isActive ? "text-black bg-white" : "text-gray-100 bg-black"}`}>Color</button>
                </div>
              </div>
            </div>
          </div>
          <div className="mb-3"></div>
          <div className="flex flex-col w-[70%]">
            <button
              className={`${supermercado.className} accordion bg-[#eee] text-[#444] cursor-pointer p-4.5 w-full text-left text-2xl border-5 outline-none transition-all duration-300`}
            >
              Step 2: Choose Frame
            </button>
            <div
              className={`${supermercado.className} panel bg-white hidden overflow-hidden text-2xl `}
            >
              <div className="flex flex-col border-2 mt-3 p-2">
                <FrameCarousel />
              </div>
            </div>
          </div>
          <div className="mb-3"></div>
          <div className="flex flex-col w-[70%]">
            <button
              className={`${supermercado.className} accordion bg-[#eee] text-[#444] cursor-pointer p-4.5 w-full text-left text-2xl border-5 outline-none transition-all duration-300`}
            >
              Step 3: Choose Design
            </button>
            <div
              className={`${supermercado.className} panel bg-white hidden overflow-hidden text-2xl `}
            >
              <div className="flex flex-col border-2 mt-3 p-2">
                <p className={``}>Designs</p>
              </div>
            </div>
          </div>
          <div className="mb-5"></div>
          <div className="flex gap-2">
            <div
              className={`${supermercado.className} bg-[#eee] text-2xl border-2 p-2`}
            >
              Take Photos
            </div>
            <div
              className={`${supermercado.className} bg-[#eee] text-2xl border-2 p-2`}
            >
              Upload Photos
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
