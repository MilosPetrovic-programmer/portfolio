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
const HEADER_CLEARANCE_PX = 32;
const PAGE_BOTTOM_TOLERANCE_PX = 2;

export function useActiveSection(sectionIds: readonly string[]): string | null {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const updateActiveSection = (): void => {
      const lastSection = sections[sections.length - 1];
      const scrollPosition = window.scrollY + window.innerHeight;
      const pageBottom = document.documentElement.scrollHeight;

      if (
        lastSection &&
        scrollPosition >= pageBottom - PAGE_BOTTOM_TOLERANCE_PX
      ) {
        setActiveSectionId((current) =>
          current === lastSection.id ? current : lastSection.id
        );
        return;
      }

      const headerBottom =
        document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
      const activationOffset = Math.max(
        NAVIGATION_ACTIVATION_OFFSET,
        headerBottom + HEADER_CLEARANCE_PX
      );
      const sectionBounds = sections.map((section) => ({
        section,
        bounds: section.getBoundingClientRect(),
      }));

      const containingSections = sectionBounds.filter(
        ({ bounds }) =>
          bounds.top <= activationOffset && bounds.bottom > activationOffset
      );
      const activeSection =
        containingSections[containingSections.length - 1]?.section ??
        sectionBounds.find(({ bounds }) => bounds.top > activationOffset)
          ?.section ??
        sectionBounds[sectionBounds.length - 1]?.section;

      setActiveSectionId((current) =>
        current === activeSection?.id ? current : (activeSection?.id ?? null)
      );
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [sectionIds]);

  return activeSectionId;
}
