import { useLanguage } from "@/lib/language-context";

import logo1 from "@assets/IMG_6277_1774885605480.JPG";
import logo2 from "@assets/IMG_6278_1774885628917.JPG";
import logo3 from "@assets/IMG_6279_1774885654233.JPG";
import logo4 from "@assets/IMG_6280_1774885670130.JPG";
import logo5 from "@assets/IMG_6281_1774885689414.JPG";
import logo6 from "@assets/IMG_6282_1774885707772.PNG";
import logo7 from "@assets/IMG_6283_1774885721175.PNG";
import logo8 from "@assets/misk_1780259423254.png";
import logo9 from "@assets/nahj-نهج_1780259429747.png";

const partnerLogos = [
  { src: logo1, alt: "King Faisal Foundation" },
  { src: logo2, alt: "Maarif" },
  { src: logo3, alt: "Prince Sultan University" },
  { src: logo4, alt: "Mrsool" },
  { src: logo5, alt: "Care Medical" },
  { src: logo6, alt: "Najm" },
  { src: logo7, alt: "Public Investment Fund" },
  { src: logo8, alt: "Misk Foundation" },
  { src: logo9, alt: "Nahj" },
];

const GAP = 48;

function LogoGroup() {
  return (
    <div
      className="flex flex-shrink-0 items-center"
      style={{ gap: `${GAP}px`, paddingRight: `${GAP}px` }}
    >
      {partnerLogos.map((logo, i) => (
        <div
          key={i}
          className="flex-shrink-0 flex items-center justify-center h-24 sm:h-32 w-44 sm:w-60 bg-white rounded-xl border border-[#E2E8F0] shadow-sm px-5 py-4"
          data-testid={`partner-logo-${i}`}
        >
          <img
            src={logo.src}
            alt={logo.alt}
            className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
          />
        </div>
      ))}
    </div>
  );
}

export function PartnersSection() {
  const { isRTL } = useLanguage();

  return (
    <section
      id="partners"
      className="py-14 sm:py-20 bg-white overflow-hidden"
      data-testid="partners-section"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-10">
        <h2
          className={`text-2xl sm:text-3xl font-bold text-[#1E293B] ${isRTL ? "text-right" : "text-left"}`}
          data-testid="partners-title"
        >
          {isRTL ? "شركاؤنا" : "Our Partners"}
        </h2>
        <p
          className={`mt-2 text-[#64748B] text-base sm:text-lg ${isRTL ? "text-right" : "text-left"}`}
          data-testid="partners-subtitle"
        >
          {isRTL
            ? "نفخر بشراكة مؤسسات رائدة تدعم مسيرة نهج"
            : "Proud to partner with leading organizations supporting Nahj's mission"}
        </p>
      </div>

      {/* dir="ltr" forces the flex track to always lay out left-to-right regardless
          of the page's RTL setting, ensuring the -50% translate creates a seamless loop */}
      <div className="relative" dir="ltr">
        <div
          className="marquee-ltr flex w-max"
          data-testid="partners-marquee"
        >
          <LogoGroup />
          <LogoGroup />
        </div>

        <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}
