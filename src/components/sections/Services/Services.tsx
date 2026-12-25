
import { services } from "@/data/services";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#faf9fc] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
            What We Offer
          </p>

          <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
            Our Fitness Services
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
            Discover fitness programs designed to help
            you build strength, improve your health and
            achieve your personal fitness goals.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
