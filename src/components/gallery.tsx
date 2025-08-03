import Image from "next/image";

const galleryImages = [
  { src: "https://placehold.co/300x400.png", alt: "Client transformation 1", hint: "fitness progress" },
  { src: "https://placehold.co/300x400.png", alt: "Client transformation 2", hint: "weight loss" },
  { src: "https://placehold.co/300x400.png", alt: "Client transformation 3", hint: "healthy lifestyle" },
  { src: "https://placehold.co/300x400.png", alt: "Client transformation 4", hint: "wellness journey" },
];

export function Gallery() {
  return (
    <section id="gallery" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-6 md:px-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
            Client Transformations
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Inspiring results from our dedicated clients. Photos shared with consent.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="relative overflow-hidden rounded-lg shadow-lg group">
              <Image
                src={image.src}
                alt={image.alt}
                width={300}
                height={400}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                data-ai-hint={image.hint}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
