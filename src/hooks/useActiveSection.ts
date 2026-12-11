import { useEffect, useState } from 'react';

export const PORTFOLIO_SECTION_IDS = [
  'experience',
  'skills',
  'credentials',
  'eduscheduler',
  'tv-emulator',
  'contact',
] as const;

const NAVIGATION_ACTIVATION_OFFSET = 96;

export function useActiveSection(sectionIds: readonly string[]): string | null {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const intersectingSections = new Set<HTMLElement>();

    const updateActiveSection = (): void => {
      const visibleSections = [...intersectingSections];
      const containingOffsetSection = visibleSections
        .filter((section) => {
          const bounds = section.getBoundingClientRect();
          return (
            bounds.top <= NAVIGATION_ACTIVATION_OFFSET &&
            bounds.bottom > NAVIGATION_ACTIVATION_OFFSET
          );
        })
        .sort(
          (first, second) =>
            second.getBoundingClientRect().top -
            first.getBoundingClientRect().top
        )[0];

      const closestSection = visibleSections
        .map((section) => ({
          section,
          distance:
            section.getBoundingClientRect().top > NAVIGATION_ACTIVATION_OFFSET
              ? section.getBoundingClientRect().top - NAVIGATION_ACTIVATION_OFFSET
              : NAVIGATION_ACTIVATION_OFFSET -
                section.getBoundingClientRect().bottom,
        }))
        .sort((first, second) => first.distance - second.distance)[0]?.section;

      const activeSection = containingOffsetSection ?? closestSection;
      setActiveSectionId(activeSection?.id ?? null);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target;
          if (!(section instanceof HTMLElement)) return;

          if (entry.isIntersecting) {
            intersectingSections.add(section);
          } else {
            intersectingSections.delete(section);
          }
        });

        updateActiveSection();
      },
      { threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      intersectingSections.clear();
    };
  }, [sectionIds]);

  return activeSectionId;
}
