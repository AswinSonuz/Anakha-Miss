import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import AbstractScene from "../three/AbstractScene";

import {
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaYoutube,
} from "react-icons/fa";

// Register GSAP plugin
gsap.registerPlugin(useGSAP);

function Hero() {

  const container = useRef(null);

  // GSAP ANIMATIONS
    useGSAP(() => {

    const tl = gsap.timeline({
        defaults: {
        ease: "power2.out",
        },
    });

    tl.from(".hero-logo", {
        y: -15,
        opacity: 0,
        duration: 0.5,
    })

    .from(".hero-nav a", {
        y: -10,
        opacity: 0,
        stagger: 0.07,
        duration: 0.35,
    }, "-=0.3")

    .from(".hero-heading", {
        y: 35,
        opacity: 0,
        duration: 0.65,
    }, "-=0.2")

    .from(".hero-title", {
        y: 45,
        opacity: 0,
        duration: 0.7,
    }, "-=0.4")

    .from(".hero-subtitle", {
        y: 15,
        opacity: 0,
        duration: 0.4,
    }, "-=0.3")

    .from(".hero-social", {
        opacity: 0,
        duration: 0.4,
    }, "-=0.2");

    }, { scope: container });


  return (

    <section
      ref={container}
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] text-white"
    >

      {/* HEADER */}
      <header className="absolute top-0 left-0 z-20 flex w-full items-start justify-between px-8 py-8 md:px-16">

        {/* LOGO */}
        <a href="#" className="hero-logo font-serif text-2xl tracking-wide">
          Aswin T R
        </a>

        {/* NAVIGATION */}
        <nav className="hero-nav flex flex-col items-end gap-3 text-sm md:text-base">

          <a href="#projects" className="transition-colors hover:text-[#d6a46a]">
            Work
          </a>

          <a href="#about" className="transition-colors hover:text-[#d6a46a]">
            About
          </a>

          <a href="#projects" className="transition-colors hover:text-[#d6a46a]">
            Projects
          </a>

          <a href="#contact" className="transition-colors hover:text-[#d6a46a]">
            Contact
          </a>

        </nav>

      </header>


      {/* 3D BACKGROUND */}

        <div className="absolute inset-0 z-0 pointer-events-auto">
             <AbstractScene />
        </div>


      {/* MAIN CONTENT */}
      <main className="relative z-10 flex min-h-screen items-center px-6 md:px-16 pointer-events-none">

        <div className="w-full">

          {/* INTRODUCTION */}
          <h2 className="hero-heading mb-2 font-serif text-5xl md:text-7xl lg:text-8xl">
            HELLO, I'M
          </h2>

          {/* NAME */}
          <h1 className="hero-title whitespace-nowrap font-serif text-[15vw] leading-none tracking-[-0.07em] md:text-[13vw]">
            ASWIN T R
          </h1>

          {/* SUBTITLE */}
          <div className="hero-subtitle mt-5 flex items-center gap-5">

            <p className="text-xs tracking-[0.25em] md:text-xl md:tracking-[0.35em]">
              CIVIL ENGINEERING STUDENT
            </p>

            <span className="h-[2px] w-12 bg-white"></span>

          </div>

        </div>

      </main>


      {/* SOCIAL MEDIA */}
      <div className="hero-social absolute bottom-8 right-8 z-20 flex items-center gap-6 md:right-16">

        <a href="#" aria-label="Instagram" className="transition hover:text-[#d6a46a]">
          <FaInstagram size={23} />
        </a>

        <a href="#" aria-label="LinkedIn" className="transition hover:text-[#d6a46a]">
          <FaLinkedinIn size={23} />
        </a>

        <a href="#" aria-label="GitHub" className="transition hover:text-[#d6a46a]">
          <FaGithub size={23} />
        </a>

        <a href="#" aria-label="YouTube" className="transition hover:text-[#d6a46a]">
          <FaYoutube size={23} />
        </a>

      </div>

    </section>

  );
}

export default Hero;