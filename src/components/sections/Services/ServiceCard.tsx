
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/types";
import Image from "next/image";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({
  service,
}: ServiceCardProps) {
  return (
    <article
      className={`group overflow-hidden rounded-3xl ${service.background} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
    >
      {/* Service Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Category Badge */}
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[10px] font-bold tracking-wider text-[#8171b5]">
          {service.category}
        </span>
      </div>

      {/* Service Content */}
      <div className="p-7">

        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-[#17152b]">
            {service.title}
          </h3>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#8171b5] transition-all duration-300 group-hover:bg-[#8171b5] group-hover:text-white">
            <ArrowUpRight size={20} />
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-gray-600">
          {service.description}
        </p>

        <a
          href="#membership"
          className="mt-6 inline-block text-sm font-bold text-[#8171b5] transition hover:text-[#5f4d96]"
        >
          Explore Service →
        </a>

      </div>
    </article>
  );
}
