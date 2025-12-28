"use client";

import About from "@/components/about";
import BlogSection from "@/components/blog-section";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Projects from "@/components/projects/projects";
import Skills from "@/components/skills";
import { BlogPost } from "@/types/blog";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugin globally
gsap.registerPlugin(ScrollTrigger);

export const PageClient = ({ posts }: { posts: BlogPost[] }) => {
  return (
    <div className="bg-slate-950 min-h-screen text-slate-50 selection:bg-cyan-500 selection:text-black">
      {/* Navbar */}
      <Navbar currentRoute={"home"} />

      <main className="relative z-10">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Experience Section */}
        <Experience />

        {/* Skills Section */}
        <Skills />

        {/* Projects Section */}
        <Projects />

        {/* Blog Section */}
        <BlogSection posts={posts} />

        {/* Contact Section */}
        <Contact />
      </main>
    </div>
  );
};
