
import { ArrowUpRight, CalendarDays, Clock } from "lucide-react";
import type { Blog } from "@/data/blogs";
import Image from "next/image";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Blog Image */}
      <div className="relative h-60 overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-[10px] font-bold tracking-wider text-[#8171b5]">
          {blog.category}
        </span>
      </div>

      {/* Blog Content */}
      <div className="p-7">

        {/* Date and Read Time */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-2">
            <CalendarDays size={15} className="text-[#8171b5]" />
            {blog.date}
          </span>

          <span className="flex items-center gap-2">
            <Clock size={15} className="text-[#8171b5]" />
            {blog.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="mt-5 text-xl font-bold leading-8 text-[#17152b] transition-colors group-hover:text-[#8171b5]">
          {blog.title}
        </h3>

        {/* Description */}
        <p className="mt-4 text-sm leading-7 text-gray-500">
          {blog.description}
        </p>

        {/* Read More */}
        <a
          href="#contact"
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#8171b5] transition hover:gap-4"
        >
          Read More
          <ArrowUpRight size={17} />
        </a>
      </div>
    </article>
  );
}
