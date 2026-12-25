
import { ArrowUpRight } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";
import Image from "next/image";

interface GalleryCardProps {
  item: GalleryItem;
  className?: string;
}

export default function GalleryCard({
  item,
  className = "",
}: GalleryCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl ${className}`}
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#17152b]/90 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
        <div>
          <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#c3b7e4]">
            {item.category}
          </p>

          <h3 className="text-lg font-bold text-white">
            {item.title}
          </h3>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#8171b5] transition-transform group-hover:rotate-45">
          <ArrowUpRight size={20} />
        </div>
      </div>
    </article>
  );
}
