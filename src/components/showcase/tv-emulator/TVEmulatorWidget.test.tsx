import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TVEmulatorWidget } from './TVEmulatorWidget';

function mockMatchMedia(matchesQuery: (query: string) => boolean) {
  return vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: matchesQuery(query),
    media: query,
    onchange: null,
    addListener: (): void => {},
    removeListener: (): void => {},
    addEventListener: (): void => {},
    removeEventListener: (): void => {},
    dispatchEvent: (): boolean => false,
  }));
}

beforeEach(() => {
  mockMatchMedia((query) => query === '(min-width: 40rem)');
});

afterEach(() => {
  vi.restoreAllMocks();
});

const mockCarouselLayout = (viewportWidth: number) => {
  const carousel = screen.getByRole('region', {
    name: 'Sample movie carousel',
  });
  const posters = Array.from(
    carousel.querySelectorAll<HTMLButtonElement>(
      '[data-tv-focus-zone="carousel"]'
    )
  );
  const scrollToMock = vi.fn((options: ScrollToOptions): void => {
    carousel.scrollLeft = options.left ?? carousel.scrollLeft;
  });

  Object.defineProperties(carousel, {
    clientLeft: { configurable: true, value: 0 },
    clientWidth: { configurable: true, value: viewportWidth },
    scrollLeft: { configurable: true, writable: true, value: 0 },
    scrollWidth: {
      configurable: true,
      value: 20 + (posters.length - 1) * 100 + 80 + 20,
    },
    scrollTo: { configurable: true, value: scrollToMock },
  });
  vi.spyOn(carousel, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, viewportWidth, 44)
  );

  posters.forEach((poster, index) => {
    vi.spyOn(poster, 'getBoundingClientRect').mockImplementation(
      () =>
        new DOMRect(
          20 + index * 100 - carousel.scrollLeft,
          0,
          80,
          44
        )
    );
  });

  return { carousel, scrollToMock };
};

describe('TVEmulatorWidget keyboard focus', () => {
  it('identifies the React demo and labels its status as app state, not device telemetry', () => {
    render(<TVEmulatorWidget />);

    expect(
      screen.getByRole('heading', { name: 'Interactive TV Interface' })
    ).toBeVisible();
    expect(screen.getByText('React demo')).toBeVisible();

    const status = screen.getByRole('group', {
      name: 'Demo status, not device telemetry',
    });
    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    expect(status).toHaveTextContent('React / browser');
    expect(status).toHaveTextContent(/movie carousel/i);
    expect(status).toHaveTextContent('Venom: The Last Dance');
    expect(status).toHaveTextContent(/no device metrics collected/i);
    expect(emulator).not.toHaveTextContent(
      /LightningJS|SolidJS|TMDB|FPS|Heap Memory|Draw Calls|512 MB|texture pooling|OOM|Target Hardware/i
    );
  });

  it('updates virtual D-pad focus when the emulator group itself is focused', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();

    await user.keyboard('{ArrowRight}');

    const wildRobotPoster = screen.getByRole('button', {
      name: /The Wild Robot/,
    });
    expect(screen.getByRole('heading', { name: 'The Wild Robot' })).toBeVisible();
    expect(wildRobotPoster).toHaveClass('ring-primary');
    expect(emulator).toHaveFocus();
  });

  it('navigates vertically into the mobile navigation using keyboard and remote controls', async () => {
    const matchMedia = mockMatchMedia(() => false);

    try {
      const user = userEvent.setup();
      render(<TVEmulatorWidget />);

      const emulator = screen.getByRole('group', {
        name: 'Smart TV emulator',
      });
      emulator.focus();
      await user.keyboard('{ArrowUp}');

      expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute(
        'aria-current',
        'location'
      );

      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('button', { name: 'Movies' })).toHaveAttribute(
        'aria-current',
        'location'
      );

      await user.keyboard('{ArrowDown}');
      expect(
        screen.getByRole('button', { name: /Venom: The Last Dance/ })
      ).toHaveAttribute('aria-current', 'true');

      await user.click(screen.getByRole('button', { name: 'Remote Up' }));
      expect(screen.getByRole('button', { name: 'Movies' })).toHaveAttribute(
        'aria-current',
        'location'
      );

      await user.click(screen.getByRole('button', { name: 'Remote Down' }));
      expect(
        screen.getByRole('button', { name: /Venom: The Last Dance/ })
      ).toHaveAttribute('aria-current', 'true');
    } finally {
      matchMedia.mockRestore();
    }
  });

  it('keeps D-pad navigation working after a poster receives DOM focus', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const venomPoster = screen.getByRole('button', {
      name: /Venom: The Last Dance/,
    });
    await user.click(venomPoster);
    expect(venomPoster).toHaveFocus();

    await user.keyboard('{ArrowRight}');

    const wildRobotPoster = screen.getByRole('button', {
      name: /The Wild Robot/,
    });
    expect(screen.getByRole('heading', { name: 'The Wild Robot' })).toBeVisible();
    expect(wildRobotPoster).toHaveFocus();
    expect(wildRobotPoster).toHaveClass('ring-primary');
  });

  it('syncs virtual focus when tabbing to a screen control and continues D-pad navigation', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();
    await user.keyboard('{Tab}');

    const homeButton = screen.getByRole('button', { name: 'Home' });
    expect(homeButton).toHaveFocus();
    expect(homeButton).toHaveClass('bg-primary');
    expect(homeButton).toHaveAttribute('aria-current', 'location');

    await user.keyboard('{ArrowDown}');

    const moviesButton = screen.getByRole('button', { name: 'Movies' });
    expect(moviesButton).toHaveFocus();
    expect(moviesButton).toHaveClass('bg-primary');
    expect(moviesButton).toHaveAttribute('aria-current', 'location');
    expect(homeButton).not.toHaveAttribute('aria-current');
  });

  it('continues navigating when a remote button has DOM focus', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const remoteUpButton = screen.getByRole('button', { name: 'Remote Up' });
    remoteUpButton.focus();

    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('heading', { name: 'The Wild Robot' })).toBeVisible();
    expect(remoteUpButton).toHaveFocus();
    expect(
      screen.getByRole('button', { name: /The Wild Robot/ })
    ).toHaveClass('ring-primary');
  });

  it('does not navigate when keyboard capture is disabled', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const activeKeyboardCapture = screen.getByRole('button', {
      name: 'Arrow Keys Active',
    });
    expect(activeKeyboardCapture).toHaveAttribute('aria-pressed', 'true');
    await user.click(activeKeyboardCapture);
    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByRole('heading', { name: 'Venom: The Last Dance' })).toBeVisible();
    const keyboardCapture = screen.getByRole('button', { name: 'Keys Paused' });
    expect(keyboardCapture).toBeVisible();
    expect(keyboardCapture).toHaveAttribute('aria-pressed', 'false');
    expect(emulator).toHaveFocus();
  });

  it('does not navigate or go Back while the emulator is powered off', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    await user.click(screen.getByRole('button', { name: 'Turn TV off' }));
    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();
    await user.keyboard('{ArrowRight}');
    await user.keyboard('{Escape}');

    expect(
      screen.getByText('Display in Standby • Press Power to Resume')
    ).toBeVisible();
    expect(screen.getByText('SYSTEM_STANDBY')).toBeVisible();
  });

  it('associates keyboard instructions with the emulator group', () => {
    render(<TVEmulatorWidget />);

    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    const instructionsId = emulator.getAttribute('aria-describedby');

    expect(instructionsId).toBeTruthy();
    const instructions = instructionsId
      ? document.getElementById(instructionsId)
      : null;
    expect(instructions).toHaveTextContent(/Arrow Keys.*Enter.*Escape/);
  });

  it('exposes the focused poster as the current item and advertises the carousel', () => {
    render(<TVEmulatorWidget />);

    expect(
      screen.getByRole('button', { name: /Venom: The Last Dance/ })
    ).toHaveAttribute('aria-current', 'true');
    expect(
      screen.getByRole('region', { name: 'Sample movie carousel' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('region', { name: 'Sample movie carousel' })
    ).toHaveClass('overscroll-x-contain');
    expect(screen.getByText('Sample data')).toBeVisible();
    expect(screen.getByText('Swipe for more')).toBeVisible();
  });

  it('returns from a focused movie to navigation on Escape', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const wildRobotPoster = screen.getByRole('button', {
      name: /The Wild Robot/,
    });
    act(() => wildRobotPoster.focus());
    await user.keyboard('{Escape}');

    const homeButton = screen.getByRole('button', { name: 'Home' });
    expect(homeButton).toHaveFocus();
    expect(homeButton).toHaveAttribute('aria-current', 'location');
  });

  it('returns from a focused navigation item to the last movie on Escape', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const moviesButton = screen.getByRole('button', { name: 'Movies' });
    act(() => moviesButton.focus());
    await user.keyboard('{Escape}');

    const venomPoster = screen.getByRole('button', {
      name: /Venom: The Last Dance/,
    });
    expect(venomPoster).toHaveFocus();
    expect(venomPoster).toHaveAttribute('aria-current', 'true');
  });

  it('returns to navigation on Escape from the focused emulator group', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();
    await user.keyboard('{Escape}');

    expect(emulator).toHaveFocus();
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'location'
    );
  });

  it('prevents the browser default for Escape inside the emulator', () => {
    render(<TVEmulatorWidget />);

    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    const escapeEvent = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      cancelable: true,
    });

    act(() => {
      emulator.dispatchEvent(escapeEvent);
    });

    expect(escapeEvent.defaultPrevented).toBe(true);
  });

  it('does not process Escape when keyboard capture is disabled', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    await user.click(screen.getByRole('button', { name: 'Arrow Keys Active' }));
    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();
    await user.keyboard('{Escape}');

    expect(
      screen.getByRole('button', { name: /Venom: The Last Dance/ })
    ).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Home' })).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('plays the focused movie when Enter is pressed on a poster', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const wildRobotPoster = screen.getByRole('button', {
      name: /The Wild Robot/,
    });
    act(() => wildRobotPoster.focus());
    await user.keyboard('{Enter}');

    expect(screen.getByRole('status')).toHaveTextContent(
      'Pokretanje: "The Wild Robot"'
    );
    const notification = screen.getByRole('status');
    expect(notification.querySelector('[lang="sr-Latn"]')).toHaveTextContent(
      'Pokretanje:'
    );
    expect(notification.querySelector('[lang="en"]')).toHaveTextContent(
      '"The Wild Robot"'
    );
    expect(screen.getByText('KEY_ENTER_STREAM')).toBeVisible();
  });

  it('opens the focused navigation destination instead of playing a movie', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const tvShowsButton = screen.getByRole('button', { name: 'TV Shows' });
    act(() => tvShowsButton.focus());
    await user.keyboard('{Enter}');

    expect(screen.getByRole('status')).toHaveTextContent('Opening: TV Shows');
    expect(
      screen.getByRole('status').querySelector('[lang="en"]')
    ).toHaveTextContent('Opening: TV Shows');
    expect(screen.getByText('KEY_ENTER_NAV_TV')).toBeVisible();
  });

  it('uses the virtual navigation destination when Enter is pressed on the emulator group', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();
    await user.keyboard('{ArrowLeft}');
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Enter}');

    expect(screen.getByRole('status')).toHaveTextContent('Opening: Movies');
    expect(screen.getByText('KEY_ENTER_NAV_MOVIES')).toBeVisible();
  });

  it('uses the same movie and navigation actions from the remote OK control', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);

    await user.click(screen.getByRole('button', { name: 'Remote Left' }));
    await user.click(screen.getByRole('button', { name: 'Remote OK Select' }));
    expect(screen.getByRole('status')).toHaveTextContent('Opening: Home');

    await user.click(screen.getByRole('button', { name: 'Remote Right' }));
    await user.click(screen.getByRole('button', { name: 'Remote Right' }));
    await user.click(screen.getByRole('button', { name: 'Remote OK Select' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Pokretanje: "The Wild Robot"'
    );
  });

  it('keeps emulator screen and remote touch targets at least 44 pixels where practical', () => {
    render(<TVEmulatorWidget />);

    const powerButton = screen.getByRole('button', { name: 'Turn TV off' });
    expect(powerButton).toHaveClass('w-11', 'h-11');
    for (const direction of ['Up', 'Down', 'Left', 'Right']) {
      expect(
        screen.getByRole('button', { name: `Remote ${direction}` })
      ).toHaveClass('w-11', 'h-11');
    }

    expect(screen.getByRole('button', { name: 'Home' })).toHaveClass(
      'w-11',
      'h-11'
    );
    expect(
      screen.getByRole('button', { name: /Venom: The Last Dance/ })
    ).toHaveClass('h-11');
    expect(screen.getByRole('button', { name: 'Arrow Keys Active' })).toHaveClass(
      'min-h-11'
    );
  });

  it('provides visible focus styles for all keyboard-operable controls', () => {
    render(<TVEmulatorWidget />);

    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    const controls = Array.from(emulator.querySelectorAll('button'));

    expect(controls.length).toBeGreaterThan(0);
    controls.forEach((control) => {
      expect(control).toHaveClass(
        'focus-visible:outline-2',
        'focus-visible:outline-amber-300'
      );
    });
  });

  it('scrolls right to reveal a poster reached with the remote', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);
    const { carousel, scrollToMock } = mockCarouselLayout(170);

    await user.click(screen.getByRole('button', { name: 'Remote Right' }));

    expect(scrollToMock).toHaveBeenCalledWith({
      left: 36,
      behavior: 'smooth',
    });
    const focusedPoster = carousel.querySelector<HTMLButtonElement>(
      '[data-tv-movie-index="1"]'
    );
    expect(focusedPoster?.getBoundingClientRect().right).toBe(164);
  });

  it('avoids smooth carousel scrolling when reduced motion is requested', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true }))
    );

    try {
      const user = userEvent.setup();
      render(<TVEmulatorWidget />);
      const { scrollToMock } = mockCarouselLayout(170);

      await user.click(screen.getByRole('button', { name: 'Remote Right' }));

      expect(scrollToMock).toHaveBeenCalledWith({
        left: 36,
        behavior: 'auto',
      });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('scrolls back left when keyboard navigation focuses an offscreen poster', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);
    const { carousel, scrollToMock } = mockCarouselLayout(170);
    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();

    await user.keyboard('{ArrowRight}');
    await user.keyboard('{ArrowLeft}');

    expect(scrollToMock).toHaveBeenNthCalledWith(1, {
      left: 36,
      behavior: 'smooth',
    });
    expect(scrollToMock).toHaveBeenNthCalledWith(2, {
      left: 14,
      behavior: 'smooth',
    });
    const focusedPoster = carousel.querySelector<HTMLButtonElement>(
      '[data-tv-movie-index="0"]'
    );
    expect(focusedPoster?.getBoundingClientRect().left).toBe(6);
  });

  it('does not scroll when the remotely focused poster is already visible', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);
    const { scrollToMock } = mockCarouselLayout(220);

    await user.click(screen.getByRole('button', { name: 'Remote Right' }));

    expect(scrollToMock).not.toHaveBeenCalled();
  });

  it('scrolls the carousel as keyboard focus advances beyond the viewport', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);
    const { carousel, scrollToMock } = mockCarouselLayout(170);
    const emulator = screen.getByRole('group', { name: 'Smart TV emulator' });
    emulator.focus();

    for (let index = 0; index < 5; index += 1) {
      await user.keyboard('{ArrowRight}');
    }

    const focusedPoster = carousel.querySelector<HTMLButtonElement>(
      '[data-tv-movie-index="5"]'
    );
    const focusedRect = focusedPoster?.getBoundingClientRect();
    expect(scrollToMock).toHaveBeenCalled();
    expect(focusedRect?.left).toBeGreaterThanOrEqual(0);
    expect(focusedRect?.right).toBeLessThanOrEqual(170);
  });

  it('keeps a DOM-focused poster visible during keyboard navigation', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);
    const { carousel, scrollToMock } = mockCarouselLayout(170);
    const firstPoster = carousel.querySelector<HTMLButtonElement>(
      '[data-tv-movie-index="0"]'
    );

    if (!firstPoster) throw new Error('Expected the first movie poster to be rendered');
    await user.click(firstPoster);
    await user.keyboard('{ArrowRight}');

    const focusedPoster = carousel.querySelector<HTMLButtonElement>(
      '[data-tv-movie-index="1"]'
    );
    expect(focusedPoster).toHaveFocus();
    expect(scrollToMock).toHaveBeenCalledWith({
      left: 36,
      behavior: 'smooth',
    });
    expect(focusedPoster?.getBoundingClientRect().right).toBe(164);
  });

  it('reveals a newly focused poster after direct movie selection', async () => {
    const user = userEvent.setup();
    render(<TVEmulatorWidget />);
    const { carousel, scrollToMock } = mockCarouselLayout(170);
    const poster = carousel.querySelector<HTMLButtonElement>(
      '[data-tv-movie-index="4"]'
    );

    if (!poster) throw new Error('Expected the fifth movie poster to be rendered');
    await user.click(poster);

    expect(
      screen.getByRole('heading', { name: 'Alien: Romulus' })
    ).toBeVisible();
    expect(scrollToMock).toHaveBeenCalled();
    const focusedRect = poster.getBoundingClientRect();
    expect(focusedRect.left).toBeGreaterThanOrEqual(0);
    expect(focusedRect.right).toBeLessThanOrEqual(170);
  });
});
