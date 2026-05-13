import Image from "next/image";
import Header from "./components/Header";
import ChooseStrip from "./components/chooseStrip";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <Header />
      <main className="flex-1 w-full bg-white">
        <ChooseStrip />
      </main>
    </div>
  );
}
