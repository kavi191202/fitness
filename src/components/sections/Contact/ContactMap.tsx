
export default function ContactMap() {
  return (
    <section className="bg-[#f7f5fb] px-6 pb-24 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
            Find Us
          </p>

          <h2 className="mt-3 text-3xl font-black text-[#17152b]">
            Visit Our Gym
          </h2>
        </div>

        <div className="overflow-hidden rounded-3xl shadow-lg">
          <iframe
            title="FITBEGIN gym location"
            src="https://www.google.com/maps?q=Cuddalore,Tamil%20Nadu,India&output=embed"
            width="100%"
            height="400"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          />
        </div>

        <p className="mt-4 text-xs text-gray-500">
          Sample map location. Update the map URL to your actual gym address.
        </p>

      </div>
    </section>
  );
}
