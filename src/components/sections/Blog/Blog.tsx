
import { blogs } from "@/data/blogs";
import BlogCard from "./BlogCard";

export default function Blog() {
  return (
    <section
      id="blog"
      className="bg-[#f7f5fb] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
              Latest News & Articles
            </p>

            <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
              Our Fitness Blog
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-500">
            Explore helpful fitness tips, nutrition advice and
            workout guides to support your healthy lifestyle.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        {/* Bottom Button */}
        <div className="mt-14 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#17152b] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#8171b5]"
          >
            Explore More Articles
          </a>
        </div>

      </div>
    </section>
  );
}
