import Image from "next/image";
import { useTranslations } from "next-intl";
import { SERVICE_ITEMS } from "@/data/portfolio";
import { FadeIn } from "@/components/motion/FadeIn";

export function ServicesSection() {
  const t = useTranslations("Home.Services");

  return (
    <section className="w-full pb-20 lg:pb-[150px]">
      <div className="container-portfolio">
        <FadeIn className="mb-14 lg:mb-[84px]">
          <h2 className="font-display text-[38px] sm:text-[50px] lg:text-[62px] font-normal leading-[1.05] tracking-[-0.64px] text-black">
            {t("title")}
          </h2>
        </FadeIn>

        <div className="border-t border-hairline">
          {SERVICE_ITEMS.map((item, idx) => (
            <FadeIn
              key={item.key}
              delay={idx * 0.08}
              className="group flex flex-col gap-8 border-b border-hairline py-10 lg:flex-row lg:items-center lg:justify-between lg:py-[54px] lg:pe-10"
            >
              <div className="relative h-[200px] w-full max-w-[294px] shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={t(`items.${item.key}.title`)}
                  fill
                  sizes="294px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-6 sm:flex-row sm:items-start lg:max-w-[1107px] lg:gap-[54px]">
                <span className="w-[68px] shrink-0 font-display text-[36px] lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.64px] text-black">
                  {t(`items.${item.key}.number`)}
                </span>

                <div className="flex flex-col gap-5 lg:gap-8 tracking-[-0.64px]">
                  <h3 className="font-display text-[22px] lg:text-[24px] font-semibold leading-[1.4] text-black">
                    {t(`items.${item.key}.title`)}
                  </h3>
                  <p className="font-sans text-[16px] lg:text-[18px] font-normal leading-[32px] text-ink-body">
                    {t(`items.${item.key}.description`)}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
