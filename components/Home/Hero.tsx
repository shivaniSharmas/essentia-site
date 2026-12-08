import Image from "next/image";

function TreatmentIcon({ type }: { type: "brush" | "sparkle" | "face" | "drop" }) {
  const paths = {
    brush: (
      <>
        <path d="m14 6 4 4" />
        <path d="m5 21 5.5-1.5L20 10a2.8 2.8 0 0 0-4-4l-9.5 9.5L5 21Z" />
        <path d="m13 7 4 4" />
      </>
    ),
    sparkle: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </>
    ),
    face: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 10h.01M15 10h.01" />
        <path d="M8.5 14.5s1.2 2 3.5 2 3.5-2 3.5-2" />
      </>
    ),
    drop: (
      <>
        <path d="M12 3s7 7.2 7 12a7 7 0 0 1-14 0c0-4.8 7-12 7-12Z" />
        <path d="M9 16a3 3 0 0 0 3 3" />
      </>
    ),
  };

  return (
    <span className="flex size-12 items-center justify-center rounded-full bg-white text-stone-600 shadow-sm">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        {paths[type]}
      </svg>
    </span>
  );
}

export  function Hero() {
  return (
    <section
      id="home"
      className="min-h-[calc(100svh-72px)] bg-[#fcf5ef]"
    >
      <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 md:grid-cols-2 md:gap-12 md:px-16 lg:px-24">
        {/* Hero text */}
        <div className="max-w-[570px]">
          <h1 className="font-serif text-[42px] leading-[1.08] tracking-[-0.035em] text-[#211b19] sm:text-6xl lg:text-[72px]">
            Polish Your
            <br />
            Natural Beauty
          </h1>

          <p className="mt-6 max-w-[540px] text-base leading-[1.55] text-[#79716d] sm:text-lg">
            We specialize in polishing your natural beauty, creating timeless
            radiance with a harmony of tradition &amp; innovation.
          </p>

          <div className="mt-8 flex max-w-[440px] gap-8 sm:gap-12">
            <div className="min-w-0">
              <p className="text-3xl font-semibold leading-none text-[#211b19] sm:text-[34px]">
                10
              </p>
              <p className="mt-2 max-w-[150px] text-sm leading-5 text-[#79716d]">
                Traditional &amp; Modern
                <br />
                Beauty Treatments
              </p>
            </div>

            <div className="min-w-0">
              <p className="whitespace-nowrap text-3xl font-semibold leading-none text-[#211b19] sm:text-[34px]">
                10,000+
              </p>
              <p className="mt-2 max-w-[150px] text-sm leading-5 text-[#79716d]">
                Satisfied clients
                <br />
                &amp; friends
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-[58px] items-center justify-center rounded-full bg-[#e9d9cf] px-8 text-sm font-medium text-[#302723] transition-colors hover:bg-[#dfcabe]"
            >
              Arrange Schedule
            </a>

            <a
              href="#services"
              className="inline-flex min-h-[58px] items-center justify-center rounded-full border border-[#e8ded7] px-8 text-sm font-medium text-[#302723] transition-colors hover:bg-white/50"
            >
              View Your Treatment
            </a>
          </div>
        </div>

        {/* Hero image and treatment card */}
        <div className="relative mx-auto w-full max-w-[590px] md:ml-auto">
          <div className="relative aspect-[3/4]  rounded-2xl">
            <Image
              src="/images/hero.avif"
              alt="Beauty analysis and natural skin treatment"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover rounded-2xl"
            />
          </div>

          <div className="absolute bottom-[-10px] right-[-10px] w-[min(275px,84%)] rounded-2xl bg-[#fffaf5]/80 p-5 shadow-sm backdrop-blur-md sm:p-6">
            <h2 className="font-serif text-lg font-semibold text-[#332923]">
              Natural Skin Treatment
            </h2>

            <div className="mt-4 flex items-center justify-between gap-2">
              <TreatmentIcon type="brush" />
              <TreatmentIcon type="sparkle" />
              <TreatmentIcon type="face" />
              <TreatmentIcon type="drop" />
            </div>

            <a
              href="#services"
              className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#eadbd1] px-4 text-sm font-medium text-[#453a34] transition-colors hover:bg-[#dfcabe]"
            >
              View Treatments
              <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}