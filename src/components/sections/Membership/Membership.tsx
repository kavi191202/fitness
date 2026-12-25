
import { memberships } from "@/data/membership";
import MembershipCard from "./MembershipCard";

export default function Membership() {
  return (
    <section
      id="membership"
      className="bg-[#f7f5fb] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
            Membership Plans
          </p>

          <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
            Choose Your Perfect Plan
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
            Choose a membership plan that matches your fitness goals.
            Start today and take the first step towards a healthier life.
          </p>
        </div>

        {/* Membership Cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {memberships.map((membership) => (
            <MembershipCard
              key={membership.id}
              membership={membership}
            />
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500">
            Need help choosing a plan?
            <a
              href="#contact"
              className="ml-2 font-bold text-[#8171b5] hover:underline"
            >
              Contact our team
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
