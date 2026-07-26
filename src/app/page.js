import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f0f] font-sans selection:bg-gray-700 selection:text-white pb-20">
      <Navbar />
      <Hero />
    </main>
  );
}
