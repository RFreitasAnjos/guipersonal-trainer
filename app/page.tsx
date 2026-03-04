import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Testimonials from "@/app/components/Testimonials";
import ServicesPlans from "@/app/components/ServicesPlans";
import About from "@/app/components/About";
import Contact from "@/app/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="">
        <Hero />
        <About />
        <Testimonials />
        <ServicesPlans />
        <Contact />
      </main>
    </>
  );
}