import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import PricingSection from "@/components/Pricing section";
import Footer from "@/components/footer";
export default function Home() {
  return (
    <div className="min-h-screen w-full relative bg-black overflow-hidden">
      {/* Pearl Mist Background with Top Glow */}
      <div
        className="absolute inset-0 z-0"
        // style={{
        //   background:
        //     // "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(226, 232, 240, 0.15), transparent 70%), #000000",
        // }}
      />
    <main>
      <Hero />
     <section id="about">
        <About />
                </section>

        <section id="features">
          <Features />
      </section>
             <section id="pricing">
          <PricingSection />
      </section>
      <Footer />
    </main>
     
    </div>
  );
}
