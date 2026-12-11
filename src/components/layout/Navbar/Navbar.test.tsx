import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Navbar } from './Navbar';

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

describe('Navbar', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, '', '/');
  });

  it('opens the mobile menu and closes it after selecting a section', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    render(<Navbar />);

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(menuButton).toHaveClass('lg:hidden');
    fireEvent.click(menuButton);

    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const navigation = screen.getByRole('navigation', {
      name: 'Portfolio sections',
    });
    expect(navigation).toBeInTheDocument();
    expect(navigation).toHaveClass('lg:static', 'lg:flex-row');

    const experienceLink = screen.getByRole('link', { name: 'Experience' });
    expect(experienceLink).toHaveAttribute('href', '#experience');
    expect(
      screen.getByRole('link', { name: 'Skills' })
    ).toHaveAttribute('href', '#skills');

    const schedulerLink = screen.getByRole('link', { name: 'EduScheduler' });
    expect(schedulerLink).toHaveAttribute('href', '#eduscheduler');
    fireEvent.click(schedulerLink);

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveFocus();
  });

  it('closes on Escape and restores focus to the menu button', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    render(<Navbar />);

    const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(menuButton);
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('closes when the user clicks outside the header', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    render(
      <>
        <Navbar />
        <button type="button">Outside target</button>
      </>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside target' }));

    expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  });

  it('marks the active portfolio section for assistive technology', () => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const section = document.createElement('section');
    section.id = 'experience';
    document.body.appendChild(section);
    vi.spyOn(section, 'getBoundingClientRect').mockReturnValue({
      top: 40,
      bottom: 640,
      left: 0,
      right: 400,
      width: 400,
      height: 600,
      x: 0,
      y: 40,
      toJSON: () => ({}),
    });

    render(<Navbar />);
    const bounds = section.getBoundingClientRect();
    act(() => {
      MockIntersectionObserver.instance?.emit([
        {
          target: section,
          isIntersecting: true,
          intersectionRatio: 1,
          boundingClientRect: bounds,
          intersectionRect: bounds,
          rootBounds: null,
          time: 0,
        },
      ]);
    });

    expect(
      screen.getByRole('link', { name: 'Experience' })
    ).toHaveAttribute('aria-current', 'location');
    section.remove();
  });
});
