
import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[720px] overflow-hidden bg-gradient-to-br from-[#f4f1fa] via-[#f9f8fc] to-[#e9e3f5] pt-32"
    >
      {/* Decorative Background */}
      <div className="absolute right-[-100px] top-32 h-[450px] w-[450px] rounded-full border border-[#b8acd4]/40" />

      <div className="absolute right-[-40px] top-48 h-[350px] w-[350px] rounded-full border border-[#b8acd4]/40" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 lg:grid-cols-2 lg:px-10">

        {/* Left Content */}
        <div className="relative z-10">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#8171b5]">
            Unleash Your Potential
          </p>

          <h1 className="max-w-xl text-5xl font-black leading-[1.12] tracking-tight text-[#17152b] sm:text-6xl lg:text-7xl">

            Once you start

            <span className="block text-[#8171b5]">
              EXERCISING
            </span>

            Never Stop
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-gray-600">
            Transform your body and mind with our expert
            trainers, personalized workout plans and
            world-class fitness facilities. Start your
            fitness journey with FITBEGIN today.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#services"
              className="flex items-center gap-3 rounded-full bg-[#8171b5] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#8171b5]/20 transition hover:-translate-y-1 hover:bg-[#6e5caa]"
            >
              Get Started
              <ArrowRight size={18} />
            </a>

            <a
              href="#about"
              className="flex items-center gap-2 rounded-full border border-[#8171b5]/30 px-6 py-4 text-sm font-semibold text-[#17152b] transition hover:bg-white"
            >
              <Play size={16} />
              Explore More
            </a>

          </div>

          {/* Statistics */}
          <div className="mt-14 flex gap-12">

            <div>
              <h2 className="text-4xl font-black text-[#17152b]">
                500+
              </h2>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                Happy Members
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-black text-[#17152b]">
                50+
              </h2>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                Expert Trainers
              </p>
            </div>

          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto flex w-full max-w-[500px] items-center justify-center">

          {/* Purple Background */}
          <div className="absolute bottom-5 h-[420px] w-[85%] rounded-[45%_45%_20%_20%] bg-[#a99acb] shadow-2xl shadow-[#8171b5]/20" />

          {/* Athlete Image */}
          <img
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&q=85"
            alt="Woman exercising and training"
            className="relative z-10 h-[480px] w-full object-contain object-bottom"

          />

          {/* Floating Card */}
          <div className="absolute bottom-8 left-0 z-20 rounded-2xl bg-white px-5 py-4 shadow-xl">
            <p className="text-xl font-black text-[#8171b5]">
              100%
            </p>
            <p className="text-xs font-medium text-gray-500">
              Fitness Commitment
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
