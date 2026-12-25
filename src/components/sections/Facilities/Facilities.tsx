
import { facilities } from "@/data/facilities";
import FacilityCard from "./FacilityCard";

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="bg-white px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
            Why Choose Us
          </p>

          <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
            Top Facilities
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
            Experience a better fitness journey with our
            modern facilities, expert guidance and
            comfortable workout environment.
          </p>

        </div>

        {/* Facility Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {facilities.map((facility) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
