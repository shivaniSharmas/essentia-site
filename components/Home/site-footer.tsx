
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#eee5df] px-6 pb-8 pt-16 text-[#302925] sm:px-10 lg:px-6 lg:pt-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
          <div>
           <a href="/" className="flex items-center gap-2.5" aria-label="Essentia home">
            <Image
              src="/images/essentia-logo.png"
              alt=""
              width={160}
              height={193}
              priority
              className="h-10 w-[34px] object-contain"
            />
            <span className="font-serif text-[22px] tracking-tight text-[#211b19] md:text-[26px]">
              Essentia
            </span>
          </a>
            <p className="mt-4 max-w-[300px] text-[15px] leading-6 text-[#77716e]">
              Premium aesthetic treatments in a luxurious and comfortable
              environment.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="font-serif text-lg">Quick Links</h2>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[15px] text-[#77716e] transition-colors hover:text-[#302925]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-serif text-lg">Contact</h2>
            <address className="mt-4 space-y-2 text-[15px] not-italic leading-6 text-[#77716e]">
              <p>Kampstraße, Dortmund</p>
              <p>
                Phone:{" "}
                <a className="hover:text-[#302925]" href="tel:+491516984039">
                  +49 1516 984039
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  className="hover:text-[#302925]"
                  href="mailto:service@essentia.com"
                >
                  service@essentia.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#d9cec7] pt-6 text-sm text-[#77716e] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 Essentia. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-[#302925]">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-[#302925]">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}