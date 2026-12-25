
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import Image from "next/image";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({
  testimonial,
}: TestimonialCardProps) {
  return (
    <article className="group rounded-3xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Quote Icon */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3f0fa] text-[#8171b5]">
          <Quote size={25} />
        </div>

        <div className="flex gap-1">
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star
              key={index}
              size={17}
              className="fill-[#f5b942] text-[#f5b942]"
            />
          ))}
        </div>
      </div>

      {/* Review */}
      <p className="min-h-32 text-sm leading-8 text-gray-600">
        &rdquo;{testimonial.message}&rdquo;
      </p>

      <div className="my-7 h-px bg-gray-100" />

      {/* Customer Profile */}
      <div className="flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          loading="lazy"
          className="h-14 w-14 rounded-full object-cover"
        />

        <div>
          <h3 className="font-bold text-[#17152b]">
            {testimonial.name}
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            {testimonial.role}
          </p>
        </div>
      </div>
    </article>
  );
}
