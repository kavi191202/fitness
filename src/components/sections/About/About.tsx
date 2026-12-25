
import { ArrowRight } from "lucide-react";
import { aboutData } from "@/data/about";
import Image from "next/image";

export default function About() {
  const MissionIcon = aboutData.mission.icon;
  const VisionIcon = aboutData.vision.icon;

  return (
    <section
      id="about"
      className="bg-white px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* About Container */}
        <div className="grid items-center gap-10 rounded-[30px] bg-[#f0edf7] p-6 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12">

          {/* Left Content */}
          <div>

            <span className="inline-block rounded-full bg-[#8171b5]/15 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#8171b5]">
              {aboutData.label}
            </span>

            <h2 className="mt-6 max-w-lg text-3xl font-black leading-tight text-[#17152b] sm:text-4xl">
              {aboutData.title}
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-gray-600">
              {aboutData.description}
            </p>

            {/* Mission and Vision */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* Mission Card */}
              <div className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3f0fa] text-[#8171b5]">
                  <MissionIcon size={23} />
                </div>

                <h3 className="text-base font-bold text-[#17152b]">
                  {aboutData.mission.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-gray-500">
                  {aboutData.mission.description}
                </p>

              </div>

              {/* Vision Card */}
              <div className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#e7f3ef] text-[#529b7e]">
                  <VisionIcon size={23} />
                </div>

                <h3 className="text-base font-bold text-[#17152b]">
                  {aboutData.vision.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-gray-500">
                  {aboutData.vision.description}
                </p>

              </div>

            </div>

            {/* Learn More Button */}
            <a
              href="#services"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#8171b5] px-6 py-3 text-sm font-semibold text-[#8171b5] transition hover:bg-[#8171b5] hover:text-white"
            >
              Learn More
              <ArrowRight size={17} />
            </a>

          </div>

          {/* Right Image */}
          <div className="relative mx-auto w-full max-w-[520px]">

            {/* Decorative Background */}
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-3xl bg-[#8171b5]/20" />

            <div className="relative overflow-hidden rounded-[24px] shadow-xl">
              <img
                src={aboutData.image}
                alt="FITBEGIN gym workout and fitness facilities"
                className="h-[350px] w-full object-cover sm:h-[430px] lg:h-[500px]"
                loading="lazy"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
