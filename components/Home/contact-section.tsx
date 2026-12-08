"use client";

function ContactIcon({
  type,
}: {
  type: "location" | "phone" | "email";
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 size-5 shrink-0 text-[#4d4743]"
    >
      {type === "location" && (
        <>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
      {type === "phone" && (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 8.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
      )}
      {type === "email" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
    </svg>
  );
}

const services = [
  "Facial Treatments",
  "Dermal Fillers",
  "Skin Rejuvenation",
  "Microblading",
  "Body Contouring",
  "Laser Hair Removal",
];

const hours = [
  ["Monday - Friday", "9:00 AM - 7:00 PM"],
  ["Saturday", "10:00 AM - 5:00 PM"],
  ["Sunday", "Closed"],
];

const fieldClassName =
  "mt-1.5 min-h-10 w-full rounded-md border border-[#dedbd8] bg-white px-3 py-2 text-sm text-[#302925] outline-none transition focus:border-[#a58a79] focus:ring-2 focus:ring-[#a58a79]/20";

export  function ContactSection() {
  return (
    <section id="contact" className="bg-[#eee5df] px-6 py-16 sm:px-10 lg:px-6 lg:py-16">
      <div className="mx-auto max-w-[1200px]">
        <header className="text-center">
          <h2 className="font-serif text-3xl leading-tight text-[#302925] sm:text-4xl">
            Get in Touch
          </h2>

          <div className="mx-auto mt-4 h-[3px] w-24 bg-[#cbb8aa]" />

          <p className="mx-auto mt-6 max-w-[680px] text-sm leading-6 text-[#77716e] sm:text-base">
            Book a consultation with our experts or inquire about our services.
            We look forward to helping you achieve your aesthetic goals.
          </p>
        </header>

        <div className="mt-14 grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          {/* Contact form */}
          <div className="rounded-lg bg-white p-6 sm:p-8">
            <h3 className="font-serif text-2xl text-[#302925]">
              Contact Form
            </h3>

            <form
              className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="block text-sm font-medium text-[#403a36]">
                Full Name *
                <input
                  className={fieldClassName}
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="block text-sm font-medium text-[#403a36]">
                Email Address *
                <input
                  className={fieldClassName}
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="block text-sm font-medium text-[#403a36]">
                Phone Number
                <input
                  className={fieldClassName}
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                />
              </label>

              <label className="block text-sm font-medium text-[#403a36]">
                Service of Interest
                <select
                  className={fieldClassName}
                  name="service"
                  defaultValue=""
                >
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-sm font-medium text-[#403a36] sm:col-span-2">
                Your Message *
                <textarea
                  className={`${fieldClassName} min-h-32 resize-y`}
                  name="message"
                  required
                />
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="min-h-12 rounded-md bg-[#e7d6cc] px-6 text-sm font-medium text-[#403731] transition-colors hover:bg-[#ddc9bd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806b5d]"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Clinic details */}
          <div className="space-y-8">
            <div className="rounded-lg bg-white p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-[#302925]">
                Visit Our Clinic
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex gap-4">
                  <ContactIcon type="location" />
                  <div>
                    <h4 className="font-serif text-base text-[#302925]">
                      Address
                    </h4>
                    <p className="mt-0.5 text-sm text-[#77716e]">
                      Kampstraße, Dortmund
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ContactIcon type="phone" />
                  <div>
                    <h4 className="font-serif text-base text-[#302925]">
                      Phone
                    </h4>
                    <a
                      href="tel:+491516984039"
                      className="mt-0.5 block text-sm text-[#77716e] hover:text-[#302925]"
                    >
                      +49 1516 984039
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ContactIcon type="email" />
                  <div>
                    <h4 className="font-serif text-base text-[#302925]">
                      Email
                    </h4>
                    <a
                      href="mailto:service@essentia.com"
                      className="mt-0.5 block text-sm text-[#77716e] hover:text-[#302925]"
                    >
                      service@essentia.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-[#302925]">
                Business Hours
              </h3>

              <dl className="mt-5 space-y-3">
                {hours.map(([day, time]) => (
                  <div
                    key={day}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-[#77716e]">{day}</dt>
                    <dd className="text-right text-[#302925]">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}