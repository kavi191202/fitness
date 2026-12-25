
import { galleryItems } from "@/data/gallery";
import GalleryCard from "./GalleryCard";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-white px-6 py-24 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#8171b5]">
              Our Gallery
            </p>

            <h2 className="text-3xl font-black text-[#17152b] sm:text-4xl">
              Explore Our Fitness World
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-500">
            Take a look at our gym facilities, fitness activities
            and training environment.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid auto-rows-[220px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <GalleryCard
            item={galleryItems[0]}
            className="sm:col-span-2 sm:row-span-2"
          />

          <GalleryCard
            item={galleryItems[1]}
          />

          <GalleryCard
            item={galleryItems[2]}
          />

          <GalleryCard
            item={galleryItems[3]}
            className="sm:col-span-2"
          />

          <GalleryCard
            item={galleryItems[4]}
          />

          <GalleryCard
            item={galleryItems[5]}
          />

        </div>

      </div>
    </section>
  );
}
