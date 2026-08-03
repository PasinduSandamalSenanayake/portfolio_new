"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function Profile() {
  const [showML, setShowML] = useState(false);
  
  // New state to trigger the initial slide-out animation
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // 1. Trigger the load animation shortly after the component mounts
    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 100); // 100ms delay makes the animation feel smoother on refresh
    
    // 2. Existing timer for the text looping effect
    const interval = setInterval(() => {
      setShowML((prev) => !prev);
    }, 2500); 
    
    return () => {
      clearTimeout(loadTimer);
      clearInterval(interval);
    };
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[85vh] w-full pt-10 lg:pt-0 gap-12 lg:gap-0 pb-20 lg:pb-0 overflow-hidden lg:overflow-visible">

      {/* Left Side: Greeting */}
      <div 
        className={`relative lg:absolute lg:left-12 xl:left-40 lg:top-1/3 z-20 text-center lg:text-left flex flex-col items-center lg:items-start order-1 lg:order-none transition-all duration-[1200ms] ease-out ${
          isLoaded 
            ? "opacity-100 translate-y-0 lg:translate-x-0" 
            : "opacity-0 translate-y-24 lg:translate-y-0 lg:translate-x-[250px] xl:translate-x-[350px]" // Starts pushed down on mobile, pushed right on desktop
        }`}
      >
        <p className="text-blue-500 text-lg md:text-xl font-medium mb-1 md:mb-2">Hello, I'm</p>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Sandamal<br />
          Senanayake
        </h1>
      </div>

      {/* Center: Your Image (Z-index increased to z-30 so text slides behind it) */}
      <div className="relative z-30 w-[300px] md:w-[400px] lg:w-[450px] h-[450px] md:h-[550px] lg:h-[650px] mt-0 lg:mt-16 flex justify-center order-2 lg:order-none flex-shrink-0">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] md:w-[350px] h-[300px] md:h-[400px] bg-blue-600/40 rounded-full blur-[100px] md:blur-[120px] -z-10"></div>
        
        <Image 
          src="/new_image.png" 
          alt="Sandamal Senanayake" 
          fill 
          priority
          className="object-cover object-bottom"
        />

        <div className="absolute bottom-0 left-0 w-full h-[35%] bg-gradient-to-t from-black via-black/80 to-transparent z-20"></div>
      </div>

      {/* Right Side: Animated Professional Titles */}
      <div 
        className={`relative lg:absolute lg:right-12 xl:right-40 lg:top-1/3 z-20 text-center lg:text-left flex flex-col items-center lg:items-start order-3 lg:order-none transition-all duration-[1200ms] ease-out ${
          isLoaded 
            ? "opacity-100 translate-y-0 lg:translate-x-0" 
            : "opacity-0 -translate-y-24 lg:translate-y-0 lg:-translate-x-[250px] xl:-translate-x-[350px]" // Starts pushed up on mobile, pushed left on desktop
        }`}
      >
        <p className="text-blue-500 text-lg md:text-xl font-semibold mb-0 md:mb-1 tracking-wide">Creative</p>
        
        <div className="relative h-[100px] md:h-[120px] lg:h-[140px] w-[300px] md:w-[380px] lg:w-[420px]">
          
          {/* FULL-STACK & DATA ANALYST */}
          <h1 
            className={`absolute top-0 w-full text-center lg:text-left text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight whitespace-nowrap transition-all duration-700 ease-in-out ${
              showML ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"
            }`}
          >
            <span className="bg-gradient-to-b from-blue-300 via-blue-700 to-blue-950 bg-clip-text text-transparent">
              Full-Stack
            </span><br />
            <span className="text-white">& Data Analyst</span>
          </h1>

          {/* ML ENGINEER & WEB DEVELOPER */}
          <h1 
            className={`absolute top-0 w-full text-center lg:text-left text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.05] tracking-tight whitespace-nowrap transition-all duration-700 ease-in-out ${
              showML ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            }`}
          >
            <span className="bg-gradient-to-b from-blue-300 via-blue-700 to-blue-950 bg-clip-text text-transparent">
              ML Engineer
            </span><br />
            <span className="text-white">& App Developer</span>
          </h1>
          
        </div>
      </div>

      {/* Bottom Left Social Icons */}
      <div 
        className={`absolute bottom-10 left-12 lg:left-32 xl:left-40 flex-col gap-5 z-20 text-gray-400 hidden lg:flex transition-all duration-1000 delay-500 ease-out ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <a href="https://www.linkedin.com/in/sandamal-senanayake-41b153287/" className="hover:text-blue-400 transition-colors hover:scale-110 transform" aria-label="LinkedIn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
        <a href="https://github.com/PasinduSandamalSenanayake" className="hover:text-blue-400 transition-colors hover:scale-110 transform" aria-label="GitHub">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
        </a>
        {/* <a href="#" className="hover:text-blue-400 transition-colors hover:scale-110 transform" aria-label="Dribbble">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path></svg>
        </a> */}
      </div>

      {/* Bottom Right Resume Link */}
      <div 
        className={`absolute bottom-10 right-12 lg:right-32 xl:right-40 z-20 hidden lg:block transition-all duration-1000 delay-500 ease-out ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <a 
          href="/resume.pdf" 
          target="_blank"
          className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest hover:text-blue-400 transition-colors uppercase group"
        >
          RESUME 
          <span className="border border-white/30 p-1 rounded-sm text-[10px] md:text-xs group-hover:border-blue-400 transition-colors">↗</span>
        </a>
      </div>
    </section>
  );
}