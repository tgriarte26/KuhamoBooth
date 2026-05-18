import Image from "next/image";
import Header from "./components/Header";
import Settings from "./components/Settings";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <Header />
      <main className="flex-1 w-full bg-white">
        <Settings />
      </main>
    </div>
  );
}
