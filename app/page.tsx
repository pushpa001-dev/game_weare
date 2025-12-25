import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Order from "@/components/Order";
import Room from "@/components/Room";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <SmoothScroll />
      <Navbar />
      <Hero />
      <Story />
      <Order />
      <Room />
      <Footer />
    </main>
  );
}
