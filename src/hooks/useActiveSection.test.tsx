import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  PORTFOLIO_SECTION_IDS,
  useActiveSection,
} from './useActiveSection';

class MockIntersectionObserver implements IntersectionObserver {
  public static instance: MockIntersectionObserver | null = null;
  public readonly root: Element | Document | null = null;
  public readonly rootMargin = '0px';
  public readonly thresholds = [0];
  private readonly callback: IntersectionObserverCallback;

  public constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    MockIntersectionObserver.instance = this;
  }

  public observe(): void {}
  public unobserve(): void {}
  public disconnect = vi.fn();
  public takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  public emit(entries: readonly IntersectionObserverEntry[]): void {
    this.callback([...entries], this);
  }
}

function createEntry(
  target: HTMLElement,
  isIntersecting: boolean
): IntersectionObserverEntry {
  return {
    target,
    isIntersecting,
    intersectionRatio: isIntersecting ? 1 : 0,
    boundingClientRect: target.getBoundingClientRect(),
    intersectionRect: target.getBoundingClientRect(),
    rootBounds: null,
    time: 0,
  };
}

describe('useActiveSection', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
    MockIntersectionObserver.instance = null;
  });

  it('selects the section at the activation offset consistently and disconnects', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    const firstSection = document.createElement('section');
    firstSection.id = 'credentials';
    const secondSection = document.createElement('section');
    secondSection.id = 'eduscheduler';
    document.body.append(firstSection, secondSection);

    vi.spyOn(firstSection, 'getBoundingClientRect').mockReturnValue({
      top: 20,
      bottom: 320,
      left: 0,
      right: 300,
      width: 300,
      height: 300,
      x: 0,
      y: 20,
      toJSON: () => ({}),
    });
    vi.spyOn(secondSection, 'getBoundingClientRect').mockReturnValue({
      top: 80,
      bottom: 480,
      left: 0,
      right: 300,
      width: 300,
      height: 400,
      x: 0,
      y: 80,
      toJSON: () => ({}),
    });

    const { result, unmount } = renderHook(() =>
      useActiveSection(['credentials', 'eduscheduler'])
    );

    act(() => {
      MockIntersectionObserver.instance?.emit([
        createEntry(firstSection, true),
        createEntry(secondSection, true),
      ]);
    });

    expect(result.current).toBe('eduscheduler');

    unmount();
    expect(MockIntersectionObserver.instance?.disconnect).toHaveBeenCalledOnce();
  });

  it('tracks the newly added experience and skills sections', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    const experienceSection = document.createElement('section');
    experienceSection.id = 'experience';
    const skillsSection = document.createElement('section');
    skillsSection.id = 'skills';
    document.body.append(experienceSection, skillsSection);

    vi.spyOn(experienceSection, 'getBoundingClientRect').mockReturnValue({
      top: 20,
      bottom: 320,
      left: 0,
      right: 300,
      width: 300,
      height: 300,
      x: 0,
      y: 20,
      toJSON: () => ({}),
    });
    vi.spyOn(skillsSection, 'getBoundingClientRect').mockReturnValue({
      top: 80,
      bottom: 480,
      left: 0,
      right: 300,
      width: 300,
      height: 400,
      x: 0,
      y: 80,
      toJSON: () => ({}),
    });

    const { result } = renderHook(() =>
      useActiveSection(PORTFOLIO_SECTION_IDS)
    );

    act(() => {
      MockIntersectionObserver.instance?.emit([
        createEntry(experienceSection, true),
        createEntry(skillsSection, true),
      ]);
    });

    expect(result.current).toBe('skills');
  });
});
