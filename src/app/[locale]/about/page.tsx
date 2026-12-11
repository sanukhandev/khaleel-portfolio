import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  ABOUT_PILLAR_KEYS,
  EXPERIENCE_ITEMS,
  TOOL_ITEMS,
} from "@/data/portfolio";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("aboutTitle") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("About");

  return (
    <div className="flex flex-col gap-20 lg:gap-[100px] pt-16 lg:pt-[140px] pb-20 lg:pb-[120px]">
      {/* Intro Split */}
      <section className="container-editorial">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20 xl:gap-[150px]">
          <FadeIn className="flex flex-1 flex-col gap-8">
            <h1 className="font-display text-[38px] sm:text-[50px] xl:text-[62px] font-normal leading-[1.13] tracking-[-2.48px] text-black">
              <span className="block">{t("headlineStart")}</span>
              <span className="block text-ink-muted">{t("headlineMuted")}</span>
            </h1>
            <div className="flex max-w-[716px] flex-col gap-3 font-sans text-[18px] lg:text-[24px] font-normal leading-[1.45] tracking-[-0.64px] text-black">
              <p>{t("bioP1")}</p>
              <p>{t("bioP2")}</p>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.12}
            className="relative aspect-[5/6] w-full max-w-[520px] lg:h-[544px] lg:w-[440px] shrink-0 overflow-hidden"
          >
            <Image
              src="/assets/hero/khaleel-portrait.png"
              alt="Khaleel Rahman"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </FadeIn>
        </div>
      </section>

      {/* Client Marquee */}
      <ClientMarquee />

      <div className="border-t border-hairline" />

      {/* Philosophy Split */}
      <section className="container-editorial">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-20 xl:gap-[150px]">
          <FadeIn className="lg:w-[540px] xl:w-[654px] shrink-0">
            <h2 className="font-display text-[36px] sm:text-[48px] xl:text-[62px] font-normal leading-[1.13] tracking-[-2.48px] text-black">
              {t("philosophyTitle")}
            </h2>
          </FadeIn>
          <FadeIn
            delay={0.08}
            className="flex flex-1 flex-col gap-4 font-sans text-[18px] font-normal leading-[32px] tracking-[-0.64px] text-ink-body"
          >
            <p>{t("philosophyP1")}</p>
            <p>{t("philosophyP2")}</p>
          </FadeIn>
        </div>
      </section>

      <div className="border-t border-hairline" />

      {/* Career Journey */}
      <section className="container-editorial">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20 xl:gap-[150px]">
          <FadeIn className="flex-1">
            <h2 className="font-display text-[36px] sm:text-[48px] xl:text-[62px] font-normal leading-[1.13] tracking-[-2.48px] text-black">
              <span className="block">{t("journeyTitleLine1")}</span>
              <span className="block">{t("journeyTitleLine2")}</span>
            </h2>
          </FadeIn>

          <div className="flex w-full max-w-[716px] flex-col">
            {EXPERIENCE_ITEMS.map((exp, idx) => (
              <FadeIn
                key={exp.key}
                delay={idx * 0.08}
                className={`flex flex-col gap-6 py-10 first:pt-0 last:pb-0 ${
                  idx !== 0 ? "border-t border-hairline" : ""
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-center gap-5">
                    <div className="flex h-[64px] w-[75px] shrink-0 items-center justify-center rounded-[8px] border border-hairline bg-white p-2">
                      {exp.key === "ults" ? (
                        <div
                          dir="ltr"
                          role="img"
                          aria-label={t(`experience.${exp.key}.company`)}
                          className="relative h-[33px] w-[55px] shrink-0"
                        >
                          <Image
                            src="/assets/about/ults-text.svg"
                            alt=""
                            width={35}
                            height={20}
                            className="pointer-events-none absolute left-[3.75px] top-[9.6px] h-[20.36px] w-[34.992px]"
                          />
                          <Image
                            src="/assets/about/ults-green.svg"
                            alt=""
                            width={13}
                            height={15}
                            className="pointer-events-none absolute left-[25.93px] top-0 h-[14.606px] w-[12.818px]"
                          />
                          <Image
                            src="/assets/about/ults-purple.svg"
                            alt=""
                            width={13}
                            height={15}
                            className="pointer-events-none absolute left-[40.16px] top-[0.04px] h-[14.568px] w-[12.884px]"
                          />
                          <Image
                            src="/assets/about/ults-orange.svg"
                            alt=""
                            width={13}
                            height={15}
                            className="pointer-events-none absolute left-[41.68px] top-[9.21px] h-[14.568px] w-[13.318px]"
                          />
                          <Image
                            src="/assets/about/ults-blue.svg"
                            alt=""
                            width={13}
                            height={15}
                            className="pointer-events-none absolute left-[40.16px] top-[18.29px] h-[14.568px] w-[12.876px]"
                          />
                        </div>
                      ) : (
                        <Image
                          src={exp.logo}
                          alt={t(`experience.${exp.key}.company`)}
                          width={exp.logoWidth}
                          height={exp.logoHeight}
                          className="max-h-9 w-auto object-contain"
                        />
                      )}
                    </div>
                    <div className="flex flex-col gap-1 tracking-[-0.64px]">
                      <h3 className="font-display text-[22px] lg:text-[24px] font-semibold leading-[32px] text-black">
                        {t(`experience.${exp.key}.company`)}
                      </h3>
                      <p className="font-sans text-[18px] font-normal leading-[24px] text-black">
                        {t(`experience.${exp.key}.role`)}
                      </p>
                    </div>
                  </div>
                  <span className="font-sans text-[18px] font-normal leading-[24px] tracking-[-0.64px] text-ink-body whitespace-nowrap">
                    {t(`experience.${exp.key}.period`)}
                  </span>
                </div>

                <p className="font-sans text-[18px] font-normal leading-[32px] tracking-[-0.64px] text-ink-body">
                  {t(`experience.${exp.key}.description`)}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-hairline" />

      {/* What I Bring */}
      <section className="container-editorial">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20 xl:gap-[150px]">
          <FadeIn className="flex-1">
            <h2 className="font-display text-[36px] sm:text-[48px] xl:text-[62px] font-normal leading-[1.13] tracking-[-2.48px] text-black">
              {t("whatIBringTitle")}
            </h2>
          </FadeIn>

          <div className="flex w-full max-w-[716px] flex-col gap-8">
            {ABOUT_PILLAR_KEYS.map((key, idx) => (
              <FadeIn
                key={key}
                delay={idx * 0.08}
                className="flex flex-col gap-14 lg:gap-[82px] bg-surface-blush p-8 lg:p-10 tracking-[-0.64px]"
              >
                <p className="font-sans text-[18px] font-normal leading-[32px] text-ink-body">
                  {t(`pillars.${key}.description`)}
                </p>
                <h3 className="font-display text-[22px] lg:text-[24px] font-semibold leading-[40px] text-black">
                  {t(`pillars.${key}.title`)}
                </h3>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-hairline" />

      {/* Tools I Use */}
      <section className="container-editorial">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-20 xl:gap-[150px]">
          <FadeIn className="flex-1">
            <h2 className="font-display text-[36px] sm:text-[48px] xl:text-[62px] font-normal leading-[1.13] tracking-[-2.48px] text-black">
              {t("toolsTitle")}
            </h2>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="flex w-full max-w-[716px] flex-col gap-10"
          >
            <div className="grid grid-cols-3 gap-6 sm:grid-cols-6 sm:gap-8">
              {TOOL_ITEMS.map((tool) => (
                <div
                  key={tool.name}
                  title={tool.name}
                  className={`flex size-[70px] items-center justify-center overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${
                    tool.bg ? "rounded-[12px] p-2.5" : ""
                  }`}
                  style={tool.bg ? { backgroundColor: tool.bg } : undefined}
                >
                  <Image
                    src={tool.src}
                    alt={tool.name}
                    width={70}
                    height={70}
                    className="size-full object-contain"
                  />
                </div>
              ))}
            </div>

            <p className="font-sans text-[18px] font-normal leading-[32px] tracking-[-0.64px] text-ink-body">
              {t("toolsDescription")}
            </p>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
