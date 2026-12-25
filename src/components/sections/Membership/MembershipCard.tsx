
import { Check, ArrowRight } from "lucide-react";
import type { Membership } from "@/types";

interface MembershipCardProps {
  membership: Membership;
}

export default function MembershipCard({
  membership,
}: MembershipCardProps) {
  return (
    <article
      className={`relative rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
        membership.popular
          ? "border-[#8171b5] bg-[#17152b] text-white shadow-lg"
          : "border-gray-100 bg-white text-[#17152b]"
      }`}
    >
      {membership.popular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#8171b5] px-5 py-2 text-xs font-bold text-white">
          MOST POPULAR
        </span>
      )}

      <h3 className="text-xl font-bold">{membership.name}</h3>

      <p className={`mt-3 text-sm leading-7 ${
        membership.popular ? "text-gray-300" : "text-gray-500"
      }`}>
        {membership.description}
      </p>

      <div className="mt-7 flex items-end gap-2">
        <span className="text-4xl font-black">
          ₹{membership.price.toLocaleString("en-IN")}
        </span>
        <span className={`pb-1 text-sm ${
          membership.popular ? "text-gray-300" : "text-gray-500"
        }`}>
          / {membership.duration}
        </span>
      </div>

      <div className={`my-8 h-px ${
        membership.popular ? "bg-white/20" : "bg-gray-100"
      }`} />

      <ul className="space-y-4">
        {membership.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <Check
              size={18}
              className="shrink-0 text-[#8171b5]"
            />
            {feature}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className={`mt-9 flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold transition ${
          membership.popular
            ? "bg-[#8171b5] text-white hover:bg-white hover:text-[#17152b]"
            : "bg-[#17152b] text-white hover:bg-[#8171b5]"
        }`}
      >
        Join Now <ArrowRight size={17} />
      </a>
    </article>
  );
}
