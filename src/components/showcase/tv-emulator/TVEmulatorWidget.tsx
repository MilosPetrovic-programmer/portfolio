import React from 'react';
import { useId, useLayoutEffect, useRef } from 'react';
import { Sparkles, Navigation } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { useTVEmulator } from '@/hooks/useTVEmulator';
import { TVDemoStatusPanel } from './TVDemoStatusPanel';
import { TVScreen } from './TVScreen';
import { TVRemoteControl } from './TVRemoteControl';

export const TVEmulatorWidget: React.FC = () => {
  const {
    movies,
    focusState,
    activeMovie,
    demoStatus,
    isPoweredOn,
    isKeyboardCapturing,
    selectedNotification,
    navigate,
    setMovieFocusIndex,
    setNavFocusSection,
    syncMovieFocusIndex,
    syncNavFocusSection,
    selectCurrentItem,
    togglePower,
    toggleKeyboardCapture,
    handleKeyDown,
  } = useTVEmulator();
  const emulatorRef = useRef<HTMLDivElement>(null);
  const shouldSyncScreenFocusRef = useRef<boolean>(false);
  const instructionsId = useId();

  useLayoutEffect((): void => {
    if (!shouldSyncScreenFocusRef.current) return;
    shouldSyncScreenFocusRef.current = false;

    const focusSelector =
      focusState.zone === 'carousel'
        ? `[data-tv-focus-zone="carousel"][data-tv-movie-index="${focusState.movieIndex}"]`
        : `[data-tv-focus-zone="nav"][data-tv-nav-section="${focusState.navSection}"]`;

    emulatorRef.current
      ?.querySelector<HTMLButtonElement>(focusSelector)
      ?.focus({ preventScroll: true });
  });

  const handleEmulatorKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ): void => {
    const isFocusNavigationKey = [
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'Escape',
    ].includes(event.key);
    const target = event.target;
    const isScreenNavigationTarget =
      target instanceof HTMLElement &&
      target.closest('[data-tv-focus-item]') !== null;

    if (
      isFocusNavigationKey &&
      isKeyboardCapturing &&
      isPoweredOn &&
      isScreenNavigationTarget
    ) {
      shouldSyncScreenFocusRef.current = true;
    }

    handleKeyDown(event);
  };

  return (
    <div
      ref={emulatorRef}
      role="group"
      aria-label="Smart TV emulator"
      aria-describedby={instructionsId}
      tabIndex={0}
      onKeyDown={handleEmulatorKeyDown}
      className="outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl"
    >
      <Card variant="surface" className="flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-foreground text-xl">
                Interactive TV Interface
              </h3>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">
                React demo
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Explore TV-style spatial navigation, virtual focus, D-pad and keyboard input, simulated screen navigation, and a sample movie carousel.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Navigation className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span id={instructionsId}>Focus the emulator, then use Arrow Keys (← ↑ → ↓), Enter, or Escape; use the remote controls as an alternative.</span>
          </div>
        </div>

        <TVDemoStatusPanel demoStatus={demoStatus} />

        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
          <div className="flex-1 w-full min-w-0">
            <TVScreen
              isPoweredOn={isPoweredOn}
              movies={movies}
              focusState={focusState}
              activeMovie={activeMovie}
              notification={selectedNotification}
              onMovieClick={setMovieFocusIndex}
              onMovieFocus={syncMovieFocusIndex}
              onNavClick={setNavFocusSection}
              onNavFocus={syncNavFocusSection}
            />
          </div>

          <div className="shrink-0 flex justify-center">
            <TVRemoteControl
              isPoweredOn={isPoweredOn}
              isKeyboardCapturing={isKeyboardCapturing}
              onNavigate={navigate}
              onSelect={selectCurrentItem}
              onTogglePower={togglePower}
              onToggleKeyboard={toggleKeyboardCapture}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            React UI with simulated TV-style interactions.
          </span>
          <span className="font-mono text-[11px]">No TV runtime or hardware benchmarks.</span>
        </div>
      </Card>
    </div>
  );
};
