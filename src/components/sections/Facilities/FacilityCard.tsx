
import type { Facility } from "@/types";

interface FacilityCardProps {
  facility: Facility;
}

export default function FacilityCard({
  facility,
}: FacilityCardProps) {
  const Icon = facility.icon;

  return (
    <article className="group rounded-2xl border border-gray-100 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#8171b5]/30 hover:shadow-xl hover:shadow-[#8171b5]/10">

      {/* Icon */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3f0fa] text-[#8171b5] transition-colors duration-300 group-hover:bg-[#8171b5] group-hover:text-white">
        <Icon size={27} strokeWidth={1.8} />
      </div>

      {/* Title */}
      <h3 className="mb-3 text-lg font-bold text-[#17152b]">
        {facility.title}
      </h3>

      {/* Description */}
      <p className="text-sm leading-7 text-gray-500">
        {facility.description}
      </p>

      {/* Bottom Decoration */}
      <div className="mt-6 h-1 w-10 rounded-full bg-[#8171b5]/30 transition-all duration-300 group-hover:w-16 group-hover:bg-[#8171b5]" />

    </article>
  );
}
