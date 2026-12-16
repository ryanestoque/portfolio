"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import TransitionLink from "@/components/ui/TransitionLink";
import type { Project } from "@/lib/projects-data";

export interface ProjectCardProps {
  project: Project;
  /** Initial SSR fallback count before client row measurement. Defaults to 4. */
  maxTags?: number;
  /** Maximum number of tag rows to display before truncating with "+n". Defaults to 2. */
  maxRows?: number;
  /** Aspect ratio class for the image container. Defaults to "aspect-video". */
  aspectRatioClass?: string;
  /** Image loading strategy. Defaults to "lazy". */
  loading?: "lazy" | "eager";
  /** Whether to preload the image in document head (only for above-the-fold LCP). Defaults to false. */
  preload?: boolean;
  /** Extra classes for the card container */
  className?: string;
}

export default function ProjectCard({
  project,
  maxTags = 4,
  maxRows = 2,
  aspectRatioClass = "aspect-video",
  loading = "lazy",
  preload = false,
  className = "",
}: ProjectCardProps) {
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    Math.min(maxTags, project.tags.length)
  );
  const measureRef = useRef<HTMLDivElement>(null);

  const updateVisibleCount = useCallback(() => {
    const container = measureRef.current;
    if (!container) return;

    const containerWidth = container.clientWidth;
    if (containerWidth <= 0) return;

    const tagEls = Array.from(
      container.querySelectorAll<HTMLElement>("[data-tag-measure]")
    );
    const badgeEl = container.querySelector<HTMLElement>("[data-badge-measure]");
    if (tagEls.length === 0 || tagEls[0].offsetWidth <= 0) return;

    const rowTops: number[] = [];
    let overflowIndex = -1;

    for (let i = 0; i < tagEls.length; i++) {
      const top = tagEls[i].offsetTop;
      if (rowTops.length === 0 || top > rowTops[rowTops.length - 1] + 2) {
        rowTops.push(top);
      }
      if (rowTops.length > maxRows) {
        overflowIndex = i;
        break;
      }
    }

    if (overflowIndex === -1) {
      setVisibleCount(tagEls.length);
      return;
    }

    const lastAllowedRowTop = rowTops[maxRows - 1];
    const gap = parseFloat(getComputedStyle(container).columnGap) || 8;
    const badgeWidth = badgeEl ? badgeEl.offsetWidth : 48;

    let nextCount = 0;
    for (let k = overflowIndex; k >= 1; k--) {
      const lastTag = tagEls[k - 1];
      if (lastTag.offsetTop < lastAllowedRowTop - 2) {
        nextCount = k;
        break;
      }
      const rightEdge = lastTag.offsetLeft + lastTag.offsetWidth + gap + badgeWidth;
      if (rightEdge <= containerWidth + 1) {
        nextCount = k;
        break;
      }
    }

    setVisibleCount(nextCount);
  }, [maxRows]);

  useLayoutEffect(() => {
    updateVisibleCount();
  }, [updateVisibleCount, project.tags]);

  useEffect(() => {
    const container = measureRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      updateVisibleCount();
    });
    observer.observe(container);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) updateVisibleCount();
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [updateVisibleCount]);

  const hiddenCount = project.tags.length - visibleCount;

  return (
    <TransitionLink
      href={`/projects/${project.slug}`}
      className={`group flex flex-col h-full border border-border bg-surface hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent transition-colors duration-500 ${className}`}
      data-cursor="project"
    >
      {/* Image Preview — decorative thumbnail inside named link; h3 provides the accessible link title */}
      <div className={`relative ${aspectRatioClass} overflow-hidden flex-shrink-0`}>
        <Image
          src={project.image}
          alt=""
          fill
          preload={preload}
          loading={preload ? undefined : loading}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 38vw"
          className={`object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
            project.darkImage ? "dark:hidden" : ""
          }`}
        />
        {project.darkImage && (
          <Image
            src={project.darkImage}
            alt=""
            fill
            preload={preload}
            loading={preload ? undefined : loading}
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 38vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 hidden dark:block"
          />
        )}
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/10 transition-colors duration-500" />
      </div>

      {/* Card Content */}
      <div className="p-5 lg:p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-heading text-xl lg:text-2xl font-medium text-text-primary group-hover:text-accent transition-colors duration-500">
            {project.title}
          </h3>
          <span className="text-xs tracking-wider uppercase text-text-tertiary flex-shrink-0 pt-1">
            {project.year}
          </span>
        </div>

        <p className="text-sm lg:text-base leading-relaxed text-text-secondary mb-5 font-normal line-clamp-2">
          {project.description}
        </p>

        <div className="relative mt-auto">
          {/* Hidden measurement mirror to pack tags into maxRows without layout flicker */}
          <div
            ref={measureRef}
            aria-hidden="true"
            className="flex flex-wrap gap-2 invisible pointer-events-none absolute inset-x-0 top-0"
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                data-tag-measure
                className="font-normal text-xs tracking-wide px-4 py-2 border border-border whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
            <span
              data-badge-measure
              className="font-normal text-xs tracking-wide px-4 py-2 border border-border whitespace-nowrap"
            >
              +{project.tags.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, visibleCount).map((tag) => (
              <span
                key={tag}
                className="font-normal text-xs tracking-wide px-4 py-2 border border-border text-text-primary whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
            {hiddenCount > 0 && (
              <span className="font-normal text-xs tracking-wide px-4 py-2 border border-border text-text-secondary whitespace-nowrap">
                +{hiddenCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </TransitionLink>
  );
}
