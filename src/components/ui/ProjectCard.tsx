"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { FadeIn } from "@/components/motion/FadeIn";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  title: string;
  category: string;
  index?: number;
}

export function ProjectCard({
  project,
  title,
  category,
  index = 0,
}: ProjectCardProps) {
  return (
    <FadeIn delay={(index % 2) * 0.08} className="group flex flex-col gap-6 lg:gap-8">
      <Link href={`/works/${project.slug}`} className="block">
        <div
          className="relative aspect-[886/632] w-full overflow-hidden"
          style={
            project.backingColor
              ? { backgroundColor: project.backingColor }
              : undefined
          }
        >
          <Image
            src={project.coverImage}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
          {project.overlayImage && (
            <Image
              src={project.overlayImage}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
            />
          )}
        </div>

        <div className="mt-6 lg:mt-8 flex flex-col gap-3 lg:gap-4 tracking-[-0.64px] text-black">
          <h3 className="font-display text-[22px] lg:text-[24px] font-semibold leading-[32px] transition-opacity duration-300 group-hover:opacity-70">
            {title}
          </h3>
          <p className="font-sans text-[16px] lg:text-[18px] font-normal leading-[24px] text-black/85">
            {category}
          </p>
        </div>
      </Link>
    </FadeIn>
  );
}
