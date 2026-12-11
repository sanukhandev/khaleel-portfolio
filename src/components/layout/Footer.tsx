import { useTranslations } from "next-intl";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { FadeIn } from "@/components/motion/FadeIn";
import { CONTACT_INFO } from "@/data/contact";

export function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer
      id="contact"
      className="w-full bg-surface-dark text-white py-16 lg:py-[84px]"
    >
      <div className="container-portfolio flex flex-col gap-20 lg:gap-[150px]">
        {/* Top CTA Row */}
        <FadeIn className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="font-display text-[40px] sm:text-[52px] xl:text-[62px] font-normal leading-[1.05] tracking-[-0.64px] text-white whitespace-nowrap">
            {t("title")}
          </h2>

          <div className="flex max-w-[707px] flex-col items-start gap-8">
            <p className="font-sans text-[22px] sm:text-[26px] xl:text-[32px] font-normal leading-[1.32] tracking-[-0.64px] text-white">
              {t("lead")}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={CONTACT_INFO.mailto}
                className="group inline-flex items-center justify-center gap-2 rounded-[34px] border border-hairline/70 px-5 py-3 font-display text-[16px] font-bold leading-[22px] tracking-[-0.64px] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                <span>{t("cta")}</span>
                <ArrowIcon
                  variant="light"
                  className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:invert"
                />
              </a>

              <div
                dir="ltr"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-[15px] text-on-dark-muted"
              >
                <a
                  href={CONTACT_INFO.mailto}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {CONTACT_INFO.email}
                </a>
                <a
                  href={CONTACT_INFO.telHref}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Bottom Copyright + Social Links */}
        <div className="flex flex-col gap-6 border-t border-footer-divider pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[16px] lg:text-[18px] font-medium leading-[26px] tracking-[-0.64px] text-white">
            {t("copyright")}
          </p>

          <div className="flex items-center gap-8 lg:gap-11 font-display text-[16px] font-semibold leading-[26px] tracking-[-0.64px] text-ink-body">
            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-white"
            >
              {t("linkedin")}
            </a>
            <a
              href={CONTACT_INFO.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-white"
            >
              {t("behance")}
            </a>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-white"
            >
              {t("whatsapp")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
