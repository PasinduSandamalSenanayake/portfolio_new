"use client";

import Link from "next/link";
import Profile from "./components/profile";
import About from "./components/about"; 
import Projects from "./components/projects";
import Education from "./components/education";
import ContactMe from "./components/contactMe";

export default function Home() {
  // Function to smoothly scroll back to the very top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="bg-black text-white overflow-x-hidden flex flex-col relative font-sans w-full">
      
      {/* Top Left Faint Blue Orb */}
      <div className="absolute top-0 -left-10 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* 1. Header Navigation - Fixed and Sticky */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 md:px-20 lg:px-40 py-6 z-[100] bg-black/60 backdrop-blur-md border-b border-white/5">
        
        {/* Changed from a <div> to a <button> with an onClick event */}
        <button 
          onClick={scrollToTop}
          className="text-lg md:text-xl font-bold tracking-wide capitalize hover:text-blue-400 transition-colors cursor-pointer"
        >
          Sandamal
        </button>
        
        <div className="flex gap-6 md:gap-12 text-xs md:text-sm font-medium">
          <Link href="#about" className="hover:text-blue-400 transition-colors">About Me</Link>
          <Link href="#projects" className="hover:text-blue-400 transition-colors">Projects</Link>
          <Link href="#contact" className="hover:text-blue-400 transition-colors">Contact</Link>
        </div>
      </nav>

      {/* =========================================
          PAGE COMPONENTS
      ========================================= */}
      
      <div className="pt-24 lg:pt-20">
        <Profile />
      </div>

      <About />

      <Projects />

      <Education />

      <ContactMe />

    </main>
  );
}