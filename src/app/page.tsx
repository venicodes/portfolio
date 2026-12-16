import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { AIAutomation } from "@/components/sections/AIAutomation";
import { CareerGrowth } from "@/components/sections/CareerGrowth";
import { Contact } from "@/components/sections/Contact";

/**
 * Single-page portfolio. The contact form only sends email when
 * RESEND_API_KEY and CONTACT_TO_EMAIL are set (see .env.example).
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <AIAutomation />
        <CareerGrowth />
        <Contact emailConfigured={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL)} />
      </main>
      <Footer />
    </>
  );
}
