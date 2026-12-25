
import { trainers } from "@/data/trainers";
import TrainerCard from "./TrainerCard";

export default function Trainers() {
  return (
    <section
      id="trainers"
      className="bg-[#f7f5fb] px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
            Our Professional Team
          </p>

          <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
            Meet Our Expert Trainers
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
            Train with experienced fitness professionals who are
            passionate about helping you achieve your health and
            fitness goals.
          </p>
        </div>

        {/* Trainer Cards */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
            />
          ))}
        </div>

        {/* Bottom Button */}
        <div className="mt-14 text-center">
          <a
            href="#membership"
            className="inline-flex items-center rounded-full bg-[#17152b] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#8171b5]"
          >
            Join Our Fitness Community
          </a>
        </div>

      </div>
    </section>
  );
}
