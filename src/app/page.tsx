"use client";
import { useEffect } from "react";
import ChatWidget from "./components/chat/ChatWidget";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import About from "./components/sections/About";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Cursor from "./components/ui/Cursor";

export default function Home() {
  useEffect(() => {
    const handleIntersection = (entry: IntersectionObserverEntry, obsever: IntersectionObserver) => {
      if(entry.isIntersecting){
        const el = entry.target as HTMLElement;
        const delay = Number.parseInt(el.dataset.delay || "0");
        setTimeout(() => el.classList.add('in-view'), delay)
        obsever.unobserve(entry.target);
      }
    };

    const obsever = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => handleIntersection(entry, obsever))
      },
      {threshold:0.1, rootMargin: "0px 0px -60px 0px"}
    )

    document.querySelectorAll('.fade-up').forEach(el => obsever.observe(el));
    return () => obsever.disconnect();
  }, []);
  return (
    <main className="grain scanline animated-bg min-h-screen">
      <Cursor />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  );
}
