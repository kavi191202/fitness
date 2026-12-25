
import { Camera, Users, ArrowUpRight } from "lucide-react";
import type { Trainer } from "@/data/trainers";
import Image from "next/image";

interface TrainerCardProps {
  trainer: Trainer;
}

export default function TrainerCard({ trainer }: TrainerCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Trainer Image */}
      <div className="relative h-80 overflow-hidden bg-[#f3f0fa]">
        <img
          src={trainer.image}
          alt={trainer.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Experience Label */}
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#8171b5]">
          {trainer.experience}
        </span>

        {/* Social Links */}
        <div className="absolute bottom-5 right-5 flex gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <a
            href={trainer.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${trainer.name} Instagram`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#8171b5] transition hover:bg-[#8171b5] hover:text-white"
          >
            <Camera size={18} />
          </a>

          <a
            href={trainer.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${trainer.name} Facebook`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#8171b5] transition hover:bg-[#8171b5] hover:text-white"
          >
            <Users size={18} />
          </a>
        </div>
      </div>

      {/* Trainer Details */}
      <div className="p-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#8171b5]">
          {trainer.specialization}
        </p>

        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-[#17152b]">
            {trainer.name}
          </h3>

          <ArrowUpRight
            size={20}
            className="text-[#8171b5] transition-transform group-hover:rotate-45"
          />
        </div>

        <p className="mt-4 text-sm leading-7 text-gray-500">
          {trainer.description}
        </p>
      </div>
    </article>
  );
}
