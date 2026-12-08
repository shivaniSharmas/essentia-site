import Image from "next/image";

const highlights = [
  {
    title: "Expertise",
    description: "Our practitioners have over 50 years of combined experience",
  },
  {
    title: "Quality",
    description: "We use only premium products and state-of-the-art equipment",
  },
  {
    title: "Personalization",
    description: "Treatments tailored to your unique features and desires",
  },
];

export  function AboutSection() {
  return (
    <section id="about" className="bg-[#f5f4f2] px-6 py-16 sm:px-10 lg:px-6 lg:py-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="font-serif text-3xl leading-tight text-[#282321] sm:text-4xl">
            About Essentia
          </h2>

          <div className="mt-6 space-y-5 text-[15px] leading-6 text-[#77716e] sm:text-base">
            <p>
              Welcome to Essentia, the aesthetic branch of Essential Medicare,
              where advanced technology and medical expertise come together to
              elevate your beauty and well-being.
            </p>

            <p>
              Our clinic specializes in non-invasive and minimally invasive
              treatments designed to care for your skin, sculpt your body, and
              rejuvenate your appearance—naturally and effectively. Backed by
              the reputation and experience of our well-established medical
              clinic, we offer a new standard of safety, precision, and results.
            </p>

            <p>
              Our team of highly skilled practitioners combines artistry with
              medical expertise to deliver treatments that are safe, effective,
              and tailored to your unique features. We stay at the forefront of
              aesthetic innovation, constantly updating our techniques and
              technologies.
            </p>
          </div>

          <div className="mt-7 space-y-4">
            {highlights.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#eadbd1] text-xs text-[#5f5149]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="size-3.5"
                  >
                    <path
                      d="m5 10 3.2 3.2L15 6.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>

                <div>
                  <h3 className="font-serif text-base leading-5 text-[#302925]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-5 text-[#77716e]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[580px] overflow-hidden rounded-xl">
          <div className="relative aspect-[2/3] w-full">
            <Image
              src="/images/about-us.jpg"
              alt="A practitioner providing a facial treatment at Essentia"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}