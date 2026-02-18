import Image from "next/image";

const images = [
  { src: "/images/eliance/IMG_7526-1229x1536.jpeg", alt: "Recepție clinică, design minimalist" },
  { src: "/images/eliance/IMG_7540-1229x1536.jpeg", alt: "Cabinet stomatologic, echipament modern" },
  { src: "/images/eliance/IMG_7556-1229x1536.jpeg", alt: "Cabinet stomatologic, lumină ambientală" },
  { src: "/images/eliance/IMG_7566-1-1229x1536.jpeg", alt: "Cabinet stomatologic, spațiu curat alb-negru" },
  { src: "/images/eliance/NED2990-2048x1363.jpg", alt: "Cabinet cu fotoliu și mobilier negru mat" },
  { src: "/images/eliance/DSC_2210-1-2048x1365.jpg", alt: "Act medical în cabinet, echipă și pacient" },
];

export default function Gallery() {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide2 text-black/55">CLINICA</p>
      <div className="mt-3 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <h2 className="font-display text-3xl tracking-tighter2 md:text-4xl">
          Spațiu calm. Experiență premium.
        </h2>
        <p className="max-w-xl text-sm text-black/60">
          Design curat, lumină controlată, atmosferă liniștită — pentru ca vizita să fie simplă.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-12">
        <div className="relative md:col-span-7 aspect-[16/10] overflow-hidden rounded-3xl bg-fog shadow-soft">
          <Image
            src={images[0].src}
            alt={images[0].alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </div>
        <div className="grid gap-4 md:col-span-5">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-fog">
            <Image
              src={images[4].src}
              alt={images[4].alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-fog">
            <Image
              src={images[2].src}
              alt={images[2].alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>

        <div className="md:col-span-12 grid gap-4 md:grid-cols-3">
          {images.slice(1, 4).map((img) => (
            <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-fog">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}