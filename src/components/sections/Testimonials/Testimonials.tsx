
import { testimonials } from "@/data/testimonials";
import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#f7f5fb] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
            Customer Reviews
          </p>

          <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
            What Our Members Say
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
            Our members inspire us every day. Discover how FITBEGIN
            supports people in achieving their fitness goals.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-14 text-center">
          <p className="text-sm text-gray-500">
            Your fitness journey starts here.
          </p>

          <a
            href="#membership"
            className="mt-5 inline-flex rounded-full bg-[#8171b5] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#17152b]"
          >
            Become a Member
          </a>
        </div>

      </div>
    </section>
  );
}
