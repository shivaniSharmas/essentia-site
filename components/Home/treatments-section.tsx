import Image from "next/image";

const treatments = [
  {
    title: "Facial Treatments",
    description: "Revitalize your skin with our premium facial treatments",
    image: "/images/treatment_1.jpg",
    alt: "Facial treatment",
  },
  {
    title: "Laser Hair Removal",
    description:
      "Say goodbye to unwanted hair with safe, long-lasting laser treatments suitable for all skin types.",
    image: "/images/treatment_2.jpg",
    alt: "Laser hair removal treatment",
  },
  {
    title: "Dermapen Microneedling",
    description:
      "Enhance skin texture and firmness by naturally boosting collagen with advanced microneedling.",
    image: "/images/treatment_3.jpg",
    alt: "Dermapen microneedling treatment",
  },
];

export  function TreatmentsSection() {
  return (
    <section id="services" className="bg-[#f8f7f5] px-6 py-16 sm:px-10 lg:px-6 lg:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center">
          <h2 className="font-serif text-3xl leading-tight text-[#282321] sm:text-4xl">
            Our Premium Services
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-24 bg-[#e8d8ce]" />

          <p className="mx-auto mt-6 max-w-[680px] text-sm leading-6 text-[#77716e] sm:text-base">
            Discover our range of premium aesthetic treatments, each designed
            to enhance your natural beauty and boost your confidence.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {treatments.map((treatment) => (
            <article
              key={treatment.title}
              className="overflow-hidden rounded-md bg-white"
            >
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src={treatment.image}
                  alt={treatment.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="font-serif text-xl text-[#302925]">
                  {treatment.title}
                </h3>

                <p className="mt-2 min-h-[48px] text-[15px] leading-6 text-[#77716e]">
                  {treatment.description}
                </p>

                <a
                  href="#services"
                  className="mt-4 inline-block text-sm font-medium text-[#51453f] underline decoration-[#d9c8bd] underline-offset-4 transition-colors hover:text-[#9a7460]"
                >
                  Learn more
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}