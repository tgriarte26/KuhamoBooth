import { Onest, Supermercado_One } from "next/font/google";
import Link from "next/link";

const supermercado = Supermercado_One({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Header() {
  return (
    /*
      <div className="flex items-center gap-10 mt-4">
          <Link href="/" className={`${supermercado.className} text-[#2d69eb] text-2xl`}>
            TikTok
          </Link>
          <Link href="/" className={`${supermercado.className} text-[#2d69eb] text-2xl`}>
            Instagram
          </Link>
          <Link href="/" className={`${supermercado.className} text-[#2d69eb] text-2xl`}>
            Gallery
          </Link>
          <Link href="/" className={`${supermercado.className} text-[#2d69eb] text-2xl`}>
            About
          </Link>
        </div>
    */
    <header className="w-full bg-white">
      <div className="flex flex-col items-center pt-5 ">
        <Link
          href="/"
          className={`${supermercado.className} text-[#eb2d4f] text-5xl select-none`}
        >
          kuhamo booth
        </Link>
      </div>
    </header>
  );
}
