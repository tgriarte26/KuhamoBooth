import { Onest, Supermercado_One } from "next/font/google";
import Link from "next/link";

const supermercado = Supermercado_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function ChooseStrip() {
  return (
    <div className="flex justify-center items-center pt-5 pb-5 gap-10 ml-5 mr-5">
      <div className="flex justify-center items-center p-2 border-[5px] border-black w-full">
        <div className="flex justify-center items-center p-10 border-[5px] border-black w-full">
          <h2 className={`${supermercado.className}`}>Choose strip:</h2>
        </div>
      </div>
      <div className="flex justify-center items-center p-2 border-[5px] border-black w-full">
        <div className="flex justify-center items-center p-10 border-[5px] border-black w-full">
          <h2 className={`${supermercado.className}`}>Choose settings:</h2>
        </div>
      </div>
    </div>
  );
}
