"use client";
import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BlogPost } from "../services/blog";
import { BlogCard } from "./blog/blog-card";

const BlogSection = ({ posts }: { posts: BlogPost[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  // Get latest 2 posts
  const articles = posts.slice(0, 2);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".blog-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power4.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="blog-section"
      ref={containerRef}
      className="py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5"
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-20">
        <div>
          <span className="text-cyan-400 uppercase tracking-widest text-sm font-bold mb-4 block">
            Thoughts & Insights
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white">
            Latest <span className="text-slate-700">Logs</span>
          </h2>
        </div>
        <div className="hidden md:block">
          <Link
            href="/blog"
            className="text-cyan-400 text-sm font-bold uppercase tracking-widest hover:text-white transition-colors"
          >
            View All
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {articles.map((article, index) => (
          <BlogCard key={article.id} article={article} index={index} />
        ))}
      </div>

      <div className="mt-12 md:hidden text-center">
        <Link
          href="/blog"
          className="px-8 py-4 border border-white/30 hover:bg-white hover:text-black transition-all duration-300 rounded-full uppercase tracking-widest text-sm w-full"
        >
          View All Articles
        </Link>
      </div>
    </section>
  );
};

export default BlogSection;
