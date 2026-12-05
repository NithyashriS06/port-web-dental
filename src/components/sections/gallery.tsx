import Image from "next/image";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const galleryImages = [
  images.gallery1,
  images.gallery2,
  images.gallery3,
  images.gallery4,
  images.gallery5,
];

export function Gallery() {
  return (
    <section id="gallery" className="section-pad">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            eyebrow="Clinic gallery"
            title="Spaces and moments that help care feel comfortable."
            description="A small collection of illustrative dental imagery. Replace these with photographs of your own clinic before launch."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <Reveal
              key={image.src}
              delay={index * 0.04}
              className={index === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""}
            >
              <figure className="group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-white p-2">
                <div
                  className={`relative w-full overflow-hidden rounded-xl ${
                    index === 0 ? "aspect-[16/9] lg:aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-premium group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="caption-3 px-2 pt-3 pb-1 text-muted">
                  Illustrative image · {image.credit}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
