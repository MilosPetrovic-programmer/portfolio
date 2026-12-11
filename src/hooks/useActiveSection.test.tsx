import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  PORTFOLIO_SECTION_IDS,
  useActiveSection,
} from './useActiveSection';

function createRect(top: number, bottom: number): DOMRect {
  return {
    top,
    bottom,
    left: 0,
    right: 800,
    width: 800,
    height: bottom - top,
    x: 0,
    y: top,
    toJSON: () => ({}),
  };
}

function setPagePosition(scrollY: number, scrollHeight: number): void {
  Object.defineProperty(window, 'scrollY', {
    configurable: true,
    value: scrollY,
  });
  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    value: 800,
  });
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  });
}

describe('useActiveSection', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('tracks every portfolio section as it crosses the sticky-header activation line', () => {
    const header = document.createElement('header');
    document.body.appendChild(header);
    vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(createRect(0, 64));
    setPagePosition(0, 5000);

    const sectionElements = PORTFOLIO_SECTION_IDS.map((id) => {
      const section = document.createElement('section');
      section.id = id;
      document.body.appendChild(section);
      vi.spyOn(section, 'getBoundingClientRect').mockReturnValue(
        createRect(-500, -100)
      );
      return section;
    });

    const { result } = renderHook(() => useActiveSection(PORTFOLIO_SECTION_IDS));

    PORTFOLIO_SECTION_IDS.forEach((sectionId, activeIndex) => {
      sectionElements.forEach((section, index) => {
        const bounds =
          index < activeIndex
            ? createRect(-400, -20)
            : index === activeIndex
              ? createRect(80, 400)
              : createRect(450, 900);
        vi.spyOn(section, 'getBoundingClientRect').mockReturnValue(bounds);
      });

      act(() => {
        window.dispatchEvent(new Event('scroll'));
      });

      expect(result.current).toBe(sectionId);
    });
  });

  it('selects Contact at the bottom of the page even when its section is short', () => {
    const header = document.createElement('header');
    document.body.appendChild(header);
    vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(createRect(0, 64));

    const sections = PORTFOLIO_SECTION_IDS.map((id) => {
      const section = document.createElement('section');
      section.id = id;
      document.body.appendChild(section);
      vi.spyOn(section, 'getBoundingClientRect').mockReturnValue(
        createRect(-500, -100)
      );
      return section;
    });
    const contact = sections[sections.length - 1];
    if (!contact) throw new Error('Contact section fixture is unavailable');

    vi.spyOn(contact, 'getBoundingClientRect').mockReturnValue(
      createRect(500, 700)
    );
    setPagePosition(3200, 4000);

    const { result } = renderHook(() => useActiveSection(PORTFOLIO_SECTION_IDS));

    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });

    expect(result.current).toBe('contact');
  });

  it('removes scroll and resize listeners when unmounted', () => {
    const section = document.createElement('section');
    section.id = 'experience';
    document.body.appendChild(section);
    const removeEventListener = vi.spyOn(window, 'removeEventListener');

    const { unmount } = renderHook(() => useActiveSection(['experience']));
    unmount();

    expect(removeEventListener).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function)
    );
    expect(removeEventListener).toHaveBeenCalledWith(
      'resize',
      expect.any(Function)
    );
  });

  it('only updates active state when the section changes', () => {
    const section = document.createElement('section');
    section.id = 'experience';
    document.body.appendChild(section);
    vi.spyOn(section, 'getBoundingClientRect').mockReturnValue(
      createRect(80, 400)
    );
    setPagePosition(0, 5000);
    const renderActiveSection = vi.fn(() =>
      useActiveSection(['experience'])
    );
    const { result } = renderHook(renderActiveSection);
    const renderCount = renderActiveSection.mock.calls.length;

    act(() => {
      window.dispatchEvent(new Event('scroll'));
      window.dispatchEvent(new Event('resize'));
    });

    expect(result.current).toBe('experience');
    expect(renderActiveSection).toHaveBeenCalledTimes(renderCount);
  });
});
