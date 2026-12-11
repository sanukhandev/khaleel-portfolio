"use client";

import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Link } from "@/i18n/navigation";
import type {
  CaseStudyData,
  CaseStudyImage,
  LocalizedText,
} from "@/data/case-studies/types";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/cn";

type LocaleKey = "en" | "ar";

function pick(text: LocalizedText | undefined, locale: LocaleKey): string {
  if (!text) return "";
  return text[locale] || text.en;
}

function ImageFrame({
  image,
  locale,
  priority = false,
}: {
  image: CaseStudyImage;
  locale: LocaleKey;
  priority?: boolean;
}) {
  const aspectClass =
    image.aspect === "tall"
      ? "aspect-[4/5]"
      : image.aspect === "square"
        ? "aspect-square"
        : image.aspect === "standard"
          ? "aspect-[4/3]"
          : image.aspect === "auto"
            ? "aspect-auto"
            : "aspect-[16/10]";

  if (image.aspect === "auto") {
    return (
      <figure className="flex flex-col gap-3">
        <div
          className="w-full overflow-hidden border border-hairline/60"
          style={image.bgColor ? { backgroundColor: image.bgColor } : undefined}
        >
          <img
            src={image.src}
            alt={pick(image.alt, locale)}
            className="h-auto w-full object-contain"
            loading={priority ? "eager" : "lazy"}
          />
        </div>
        {image.caption && (
          <figcaption className="font-sans text-sm text-ink-body">
            {pick(image.caption, locale)}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="flex flex-col gap-3">
      <div
        className={cn(
          "relative w-full overflow-hidden border border-hairline/50",
          aspectClass
        )}
        style={image.bgColor ? { backgroundColor: image.bgColor } : undefined}
      >
        <Image
          src={image.src}
          alt={pick(image.alt, locale)}
          fill
          priority={priority}
          sizes="(max-width: 1280px) 100vw, 1520px"
          className="object-cover"
        />
      </div>
      {image.caption && (
        <figcaption className="font-sans text-sm text-ink-body">
          {pick(image.caption, locale)}
        </figcaption>
      )}
    </figure>
  );
}

interface CaseStudyRendererProps {
  study: CaseStudyData;
  locale: LocaleKey;
  nextProject: ProjectItem;
  nextProjectTitle: string;
  labels: {
    backToWorks: string;
    nextProject: string;
    viewLive: string;
  };
}

export function CaseStudyRenderer({
  study,
  locale,
  nextProject,
  nextProjectTitle,
  labels,
}: CaseStudyRendererProps) {
  return (
    <article className="flex flex-col gap-20 lg:gap-[100px] pt-14 lg:pt-[140px] pb-20 lg:pb-[120px]">
      {/* 1. Hero Header + Full Cover */}
      <section className="container-editorial flex flex-col gap-12 lg:gap-16">
        <FadeIn className="flex flex-col gap-6">
          <Link
            href="/works"
            className="inline-flex w-fit items-center gap-2 font-display text-sm font-semibold text-ink-body transition-colors hover:text-black"
          >
            <ArrowIcon variant="dark" direction="backward" className="size-4" />
            <span>{labels.backToWorks}</span>
          </Link>

          <h1 className="font-display text-[36px] sm:text-[50px] xl:text-[62px] font-normal leading-[1.13] tracking-[-2.48px] text-black">
            {pick(study.heroHeading, locale)}
          </h1>
          <p className="font-sans text-[18px] lg:text-[24px] font-normal leading-[32px] tracking-[-0.64px] text-ink-body">
            {pick(study.heroSubtitle, locale)}
          </p>
        </FadeIn>

        <FadeIn
          delay={0.1}
          className="relative aspect-[1520/946] w-full overflow-hidden"
          style={
            study.heroBackingColor
              ? { backgroundColor: study.heroBackingColor }
              : undefined
          }
        >
          <Image
            src={study.heroImage}
            alt={pick(study.heroHeading, locale)}
            fill
            priority
            sizes="(max-width: 1520px) 100vw, 1520px"
            className="object-cover"
          />
        </FadeIn>
      </section>

      {/* 2. Overview & Metadata Table (matches Figma px-[350px] split) */}
      <section className="container-editorial">
        <div className="mx-auto flex max-w-[1220px] flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-20">
          <FadeIn className="flex max-w-[540px] flex-col items-start gap-10">
            <p className="font-sans text-[20px] lg:text-[24px] font-normal leading-[34px] tracking-[-0.64px] text-black">
              {pick(study.overview, locale)}
            </p>
            {study.liveUrl ? (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-[4px] border border-hairline px-5 py-3 font-display text-[16px] font-semibold tracking-[-0.64px] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                <span>{pick(study.liveLabel, locale) || labels.viewLive}</span>
                <ArrowIcon
                  variant="dark"
                  className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:invert"
                />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-[4px] border border-hairline px-5 py-3 font-display text-[16px] font-semibold tracking-[-0.64px] text-ink">
                <span>{pick(study.liveLabel, locale) || labels.viewLive}</span>
                <ArrowIcon variant="dark" />
              </span>
            )}
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="flex w-full max-w-[480px] flex-col divide-y divide-hairline border-y border-hairline"
          >
            {study.metadata.map((row, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-6 py-4 text-[17px] lg:text-[18px] tracking-[-0.64px]"
              >
                <span className="font-sans font-medium text-ink-body shrink-0">
                  {pick(row.label, locale)}
                </span>
                <span className="font-sans font-normal text-black text-end">
                  {pick(row.value, locale)}
                </span>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* 3. Modular Editorial Sections */}
      {study.sections.map((section, sIdx) => {
        if (section.type === "text-block") {
          return (
            <section
              key={sIdx}
              className="container-editorial border-t border-hairline pt-16 lg:pt-[84px]"
            >
              <div className="mx-auto flex max-w-[1220px] flex-col gap-10">
                <FadeIn className="flex flex-col gap-4">
                  {section.eyebrow && (
                    <span className="font-display text-sm font-semibold uppercase tracking-widest text-ink-muted">
                      {pick(section.eyebrow, locale)}
                    </span>
                  )}
                  <h2 className="font-display text-[32px] sm:text-[44px] xl:text-[62px] font-normal leading-[1.08] tracking-[-1.2px] text-black">
                    {pick(section.heading, locale)}
                  </h2>
                </FadeIn>

                <FadeIn
                  delay={0.06}
                  className="flex max-w-[920px] flex-col gap-5 font-sans text-[18px] lg:text-[20px] font-normal leading-[34px] tracking-[-0.4px] text-ink-body"
                >
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{pick(p, locale)}</p>
                  ))}
                </FadeIn>

                {section.highlights && section.highlights.length > 0 && (
                  <FadeIn
                    delay={0.1}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 pt-2"
                  >
                    {section.highlights.map((h, hIdx) => (
                      <div
                        key={hIdx}
                        className="border border-hairline bg-surface-blush/60 p-6 font-sans text-[16px] leading-[26px] text-ink"
                      >
                        {pick(h, locale)}
                      </div>
                    ))}
                  </FadeIn>
                )}

                {section.image && (
                  <FadeIn delay={0.12} className="pt-4">
                    <ImageFrame image={section.image} locale={locale} />
                  </FadeIn>
                )}
              </div>
            </section>
          );
        }

        if (section.type === "pillars") {
          return (
            <section
              key={sIdx}
              className="container-editorial border-t border-hairline pt-16 lg:pt-[84px]"
            >
              <div className="mx-auto flex max-w-[1220px] flex-col gap-12">
                <FadeIn className="flex flex-col gap-4">
                  <h2 className="font-display text-[32px] sm:text-[44px] xl:text-[62px] font-normal leading-[1.08] tracking-[-1.2px] text-black">
                    {pick(section.heading, locale)}
                  </h2>
                  {section.intro && (
                    <p className="max-w-[820px] font-sans text-[18px] lg:text-[20px] leading-[32px] text-ink-body">
                      {pick(section.intro, locale)}
                    </p>
                  )}
                </FadeIn>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {section.items.map((item, iIdx) => (
                    <FadeIn
                      key={iIdx}
                      delay={iIdx * 0.08}
                      className="flex flex-col justify-between gap-10 border border-hairline bg-surface-blush p-8"
                    >
                      {item.icon ? (
                        <img
                          src={item.icon}
                          alt=""
                          width={44}
                          height={44}
                          aria-hidden="true"
                          className="size-11 object-contain"
                        />
                      ) : (
                        <span
                          className="font-display text-3xl font-semibold"
                          style={{ color: study.accentColor }}
                        >
                          0{iIdx + 1}
                        </span>
                      )}
                      <div className="flex flex-col gap-3">
                        <h3 className="font-display text-[22px] lg:text-[24px] font-semibold leading-[32px] text-black">
                          {pick(item.title, locale)}
                        </h3>
                        <p className="font-sans text-[16px] lg:text-[17px] leading-[28px] text-ink-body">
                          {pick(item.description, locale)}
                        </p>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "showcase") {
          const cols = section.columns === 2 ? "md:grid-cols-2" : "grid-cols-1";
          return (
            <section
              key={sIdx}
              className="container-editorial border-t border-hairline pt-16 lg:pt-[84px]"
            >
              <div className="mx-auto flex max-w-[1520px] flex-col gap-12">
                <FadeIn className="mx-auto flex w-full max-w-[1220px] flex-col gap-5">
                  <h2 className="font-display text-[32px] sm:text-[44px] xl:text-[62px] font-normal leading-[1.08] tracking-[-1.2px] text-black">
                    {pick(section.heading, locale)}
                  </h2>
                  {section.description && (
                    <p className="max-w-[840px] font-sans text-[18px] lg:text-[20px] leading-[32px] text-ink-body">
                      {pick(section.description, locale)}
                    </p>
                  )}
                </FadeIn>

                {section.steps && section.steps.length > 0 && (
                  <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 gap-6 md:grid-cols-3">
                    {section.steps.map((step, stIdx) => (
                      <FadeIn
                        key={stIdx}
                        delay={stIdx * 0.06}
                        className="flex flex-col gap-3 border-t-2 border-black pt-5"
                      >
                        <span className="font-display text-sm font-semibold text-ink-muted">
                          {step.number || `0${stIdx + 1}`}
                        </span>
                        <h3 className="font-display text-[20px] lg:text-[22px] font-semibold text-black">
                          {pick(step.title, locale)}
                        </h3>
                        <p className="font-sans text-[16px] leading-[26px] text-ink-body">
                          {pick(step.description, locale)}
                        </p>
                      </FadeIn>
                    ))}
                  </div>
                )}

                <div className={cn("grid gap-8", cols)}>
                  {section.images.map((img, imgIdx) => (
                    <FadeIn key={imgIdx} delay={(imgIdx % 2) * 0.08}>
                      <ImageFrame image={img} locale={locale} />
                    </FadeIn>
                  ))}
                </div>
              </div>
            </section>
          );
        }

        if (section.type === "visual-language") {
          return (
            <section
              key={sIdx}
              className="container-editorial border-t border-hairline pt-16 lg:pt-[84px]"
            >
              <div className="mx-auto flex max-w-[1520px] flex-col gap-12">
                <FadeIn className="mx-auto flex w-full max-w-[1220px] flex-col gap-5">
                  <h2 className="font-display text-[32px] sm:text-[44px] xl:text-[62px] font-normal leading-[1.08] tracking-[-1.2px] text-black">
                    {pick(section.heading, locale)}
                  </h2>
                  {section.description && (
                    <p className="max-w-[840px] font-sans text-[18px] lg:text-[20px] leading-[32px] text-ink-body">
                      {pick(section.description, locale)}
                    </p>
                  )}
                </FadeIn>

                {section.palette && section.palette.length > 0 && (
                  <FadeIn className="mx-auto grid w-full max-w-[1220px] grid-cols-2 gap-4 sm:grid-cols-4">
                    {section.palette.map((swatch) => (
                      <div
                        key={swatch.hex}
                        className="flex flex-col border border-hairline"
                      >
                        <div
                          className="h-20 w-full"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <div className="flex items-center justify-between px-3 py-2.5 text-sm">
                          <span className="font-display font-medium text-ink">
                            {swatch.name}
                          </span>
                          <span className="font-mono text-xs text-ink-body uppercase">
                            {swatch.hex}
                          </span>
                        </div>
                      </div>
                    ))}
                  </FadeIn>
                )}

                {section.images.length > 0 && (
                  <div className="grid grid-cols-1 gap-8">
                    {section.images.map((img, imgIdx) => (
                      <FadeIn key={imgIdx} delay={imgIdx * 0.08}>
                        <ImageFrame image={img} locale={locale} />
                      </FadeIn>
                    ))}
                  </div>
                )}

                {section.videoPlaceholderLabel && (
                  <FadeIn className="mx-auto flex aspect-[16/9] w-full max-w-[1220px] items-center justify-center border border-hairline bg-[#F8F9FB]">
                    <span className="font-sans text-[20px] lg:text-[24px] tracking-[-0.64px] text-ink-subtle">
                      {pick(section.videoPlaceholderLabel, locale)}
                    </span>
                  </FadeIn>
                )}
              </div>
            </section>
          );
        }

        // learnings
        return (
          <section
            key={sIdx}
            className="container-editorial border-t border-hairline pt-16 lg:pt-[84px]"
          >
            <div className="mx-auto flex max-w-[1220px] flex-col gap-8">
              <FadeIn>
                <h2 className="font-display text-[32px] sm:text-[44px] xl:text-[62px] font-normal leading-[1.08] tracking-[-1.2px] text-black">
                  {pick(section.heading, locale)}
                </h2>
              </FadeIn>
              <FadeIn
                delay={0.06}
                className="flex max-w-[920px] flex-col gap-5 font-sans text-[18px] lg:text-[20px] leading-[34px] text-ink-body"
              >
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{pick(p, locale)}</p>
                ))}
              </FadeIn>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="grid max-w-[920px] grid-cols-1 gap-3 pt-2">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-3 font-sans text-[17px] leading-[28px] text-ink"
                    >
                      <span
                        className="mt-2.5 size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: study.accentColor }}
                      />
                      <span>{pick(b, locale)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}

      {/* 4. Next Project Banner */}
      <section className="container-editorial border-t border-hairline pt-16">
        <Link
          href={`/works/${nextProject.slug}`}
          className="group flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-col gap-2">
            <span className="font-sans text-[18px] text-ink-subtle">
              {labels.nextProject}
            </span>
            <h2 className="font-display text-[32px] sm:text-[44px] lg:text-[54px] font-normal tracking-[-1.2px] text-black transition-opacity group-hover:opacity-70">
              {nextProjectTitle}
            </h2>
          </div>
          <ArrowIcon
            variant="dark"
            className="size-10 group-hover:translate-x-2 rtl:group-hover:-translate-x-2"
          />
        </Link>
      </section>
    </article>
  );
}
