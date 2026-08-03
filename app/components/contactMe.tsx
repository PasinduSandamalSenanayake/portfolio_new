"use client";

import { useState } from "react";

export default function ContactMe() {
  const [copied, setCopied] = useState(false);
  const myEmail = "sandamalsenanayake9@gmail.com"; // Replace with your actual email

  // Function to handle copying the email to the clipboard
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(myEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
  };

  // Reusable component for the links with the arrow icon
  const SocialLink = ({ href, text }: { href: string, text: string }) => (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors py-1 group"
    >
      {text}
      <svg 
        className="w-3 h-3 text-gray-400 group-hover:text-blue-400 transition-colors" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        viewBox="0 0 24 24"
      >
        <line x1="7" y1="17" x2="17" y2="7"></line>
        <polyline points="7 7 17 7 17 17"></polyline>
      </svg>
    </a>
  );

  return (
    <section id="contact" className="relative w-full pt-32 pb-10 bg-black flex flex-col items-center z-20 px-8 md:px-12 lg:px-24">
      
      {/* Top Section: Header & Copy Button */}
      <div className="flex flex-col items-center text-center w-full mb-24">
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-3">
          Contact Me
        </h2>
        <p className="text-gray-400 text-lg mb-8">
          Tell me about your next project.
        </p>
        
        {/* Glowing Copy Email Button */}
        <button 
          onClick={handleCopyEmail}
          className="px-8 py-3 rounded-full border border-blue-500 text-white font-medium flex items-center gap-3 bg-blue-900/20 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] hover:bg-blue-800/30 transition-all duration-300 active:scale-95"
        >
          {copied ? "Email Copied!" : "Copy email"}
          
          {/* Copy Icon / Check Icon */}
          {copied ? (
             <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
               <polyline points="20 6 9 17 4 12"></polyline>
             </svg>
          ) : (
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          )}
        </button>
      </div>

      {/* Middle Section: 3-Column Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 w-full max-w-5xl mb-32">
        
        {/* Column 1: Email & Location */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-8">
            <h3 className="text-blue-500 text-lg font-semibold mb-2">Email</h3>
            <p className="text-gray-300">{myEmail}</p>
          </div>
          <div>
            <h3 className="text-blue-500 text-lg font-semibold mb-2">Location</h3>
            <p className="text-gray-300">Sri Lanka</p>
          </div>
        </div>

        {/* Column 2: Social Media */}
        <div className="flex flex-col items-center">
          <h3 className="text-blue-500 text-lg font-semibold mb-4 text-center md:text-left">Social Media</h3>
          <div className="flex flex-col items-start gap-1">
            <SocialLink href="https://www.linkedin.com/in/sandamal-senanayake-41b153287/" text="LinkedIn" />
            <SocialLink href="https://github.com/PasinduSandamalSenanayake" text="GitHub" />
            {/* <SocialLink href="#" text="Dribbble" />
            <SocialLink href="#" text="GitLab" /> */}
          </div>
        </div>

        {/* Column 3: Chat/Direct Messages */}
        <div className="flex flex-col items-center">
          <h3 className="text-blue-500 text-lg font-semibold mb-4 text-center md:text-left">Write Me & We'll Talk</h3>
          <div className="flex flex-col items-start gap-1">
            <SocialLink href="#" text="WhatsApp" />
            <SocialLink href="#" text="Messenger" />
            <SocialLink href="#" text="Telegram" />
            <SocialLink href="#" text="Instagram" />
          </div>
        </div>

      </div>

      {/* Bottom Section: Footer */}
      <div className="flex flex-col items-center text-center text-sm text-gray-500 gap-2 border-t border-white/5 pt-8 w-full">
        <p>All Rights Reserved By Sandamal Senanayake</p>
        <p>© 2026</p>
      </div>

    </section>
  );
}