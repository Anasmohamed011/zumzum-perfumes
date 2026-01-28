
import { useEffect } from "react";
import { gsap } from "gsap";

export default function Home() {
  useEffect(() => {
    gsap.from(".hero-title", { opacity: 0, y: -50, duration: 1 });
    gsap.from(".hero-button", { opacity: 0, y: 50, duration: 1, delay: 0.5 });
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      <nav className="flex justify-between p-6">
        <div className="text-xl font-bold">ZumZum Perfumes</div>
        <div>
          <button className="mx-2">AR</button>
          <button className="mx-2">EN</button>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center h-[70vh] text-center">
        <h1 className="hero-title text-5xl font-bold text-gold mb-6">ZumZum Perfumes</h1>
        <button className="hero-button bg-gold text-white px-6 py-3 rounded-md">Shop Now</button>
        <div className="mt-10 w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center">Bottle</div>
      </section>

      <section className="py-16 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1,2,3,4].map((p) => (
          <div key={p} className="border p-4 rounded-lg hover:shadow-lg transition-all">
            <div className="h-48 bg-gray-100 mb-4 flex items-center justify-center">Product {p} Image</div>
            <h2 className="font-semibold text-lg mb-2">Product {p}</h2>
            <p className="text-gold font-bold">$99</p>
          </div>
        ))}
      </section>

      <footer className="bg-black text-white py-8 text-center">
        <p>ZumZum Perfumes © 2026</p>
        <p>Placeholder WhatsApp | Placeholder Payment</p>
      </footer>
    </div>
  );
}
