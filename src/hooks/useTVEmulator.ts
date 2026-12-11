import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  POPULAR_MOVIES,
  calculateNextTVFocus,
  type TVNavigationOrientation,
  type TVFocusState,
} from '@/services/tv/spatialNavigationEngine';
import type {
  TVMovieItem,
  TVNavSection,
  DPadDirection,
  TVDemoStatus,
  TVNotification,
} from '@/types/smart-tv';

const TV_NAV_LABELS: Readonly<Record<TVNavSection, string>> = {
  home: 'Home',
  movies: 'Movies',
  tv: 'TV Shows',
  settings: 'Settings',
};

const TV_DESKTOP_MEDIA_QUERY = '(min-width: 40rem)';

function getNavigationOrientation(): TVNavigationOrientation {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return 'vertical';
  }

  return window.matchMedia(TV_DESKTOP_MEDIA_QUERY).matches
    ? 'vertical'
    : 'horizontal';
}

export interface UseTVEmulatorReturn {
  readonly movies: readonly TVMovieItem[];
  readonly focusState: TVFocusState;
  readonly activeMovie: TVMovieItem;
  readonly demoStatus: TVDemoStatus;
  readonly isPoweredOn: boolean;
  readonly isKeyboardCapturing: boolean;
  readonly selectedNotification: TVNotification | null;
  readonly navigate: (direction: DPadDirection) => void;
  readonly setMovieFocusIndex: (index: number) => void;
  readonly setNavFocusSection: (section: TVNavSection) => void;
  readonly syncMovieFocusIndex: (index: number) => void;
  readonly syncNavFocusSection: (section: TVNavSection) => void;
  readonly selectCurrentItem: () => void;
  readonly togglePower: () => void;
  readonly toggleKeyboardCapture: () => void;
  readonly handleKeyDown: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
}

export function useTVEmulator(): UseTVEmulatorReturn {
  const movies = POPULAR_MOVIES;
  const [focusState, setFocusState] = useState<TVFocusState>({
    zone: 'carousel',
    movieIndex: 0,
    navSection: 'home',
  });
  const [isPoweredOn, setIsPoweredOn] = useState<boolean>(true);
  const [isKeyboardCapturing, setIsKeyboardCapturing] = useState<boolean>(true);
  const [lastAction, setLastAction] = useState<string>('DEMO_READY');
  const [selectedNotification, setSelectedNotification] =
    useState<TVNotification | null>(null);
  const notificationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (notificationTimeoutRef.current !== null) {
        clearTimeout(notificationTimeoutRef.current);
      }
    };
  }, []);

  const activeMovie = useMemo<TVMovieItem>(() => {
    return movies[focusState.movieIndex] ?? movies[0]!;
  }, [movies, focusState.movieIndex]);

  const navigate = useCallback(
    (direction: DPadDirection): void => {
      if (!isPoweredOn) return;
      const navigationOrientation = getNavigationOrientation();
      setFocusState((prev) =>
        calculateNextTVFocus(
          prev,
          direction,
          movies.length,
          navigationOrientation
        )
      );
      setLastAction(`KEY_${direction.toUpperCase()}`);
    },
    [isPoweredOn, movies.length]
  );

  const navigateBack = useCallback((): void => {
    if (!isPoweredOn) return;
    setFocusState((prev) => calculateNextTVFocus(prev, 'back', movies.length));
    setLastAction('KEY_BACK');
  }, [isPoweredOn, movies.length]);

  const setMovieFocusIndex = useCallback((index: number): void => {
    setFocusState((prev) => ({
      ...prev,
      zone: 'carousel',
      movieIndex: index,
    }));
    setLastAction('CLICK_CAROUSEL_POSTER');
  }, []);

  const setNavFocusSection = useCallback((section: TVNavSection): void => {
    setFocusState((prev) => ({
      ...prev,
      zone: 'nav',
      navSection: section,
    }));
    setLastAction(`CLICK_NAV_${section.toUpperCase()}`);
  }, []);

  const syncMovieFocusIndex = useCallback((index: number): void => {
    setFocusState((prev) => ({
      ...prev,
      zone: 'carousel',
      movieIndex: index,
    }));
  }, []);

  const syncNavFocusSection = useCallback((section: TVNavSection): void => {
    setFocusState((prev) => ({
      ...prev,
      zone: 'nav',
      navSection: section,
    }));
  }, []);

  const selectCurrentItem = useCallback((): void => {
    if (!isPoweredOn) return;
    const isMovieFocused = focusState.zone === 'carousel';
    setLastAction(
      isMovieFocused
        ? 'KEY_ENTER_STREAM'
        : `KEY_ENTER_NAV_${focusState.navSection.toUpperCase()}`
    );
    setSelectedNotification(
      isMovieFocused
        ? { type: 'play', movie: activeMovie }
        : {
            type: 'navigation',
            label: TV_NAV_LABELS[focusState.navSection],
          }
    );
    if (notificationTimeoutRef.current !== null) {
      clearTimeout(notificationTimeoutRef.current);
    }
    notificationTimeoutRef.current = setTimeout(() => {
      setSelectedNotification(null);
      notificationTimeoutRef.current = null;
    }, 3500);
  }, [isPoweredOn, activeMovie, focusState]);

  const togglePower = useCallback((): void => {
    setIsPoweredOn((prev) => {
      const next = !prev;
      setLastAction(next ? 'SYSTEM_POWER_ON' : 'SYSTEM_STANDBY');
      if (!next) {
        if (notificationTimeoutRef.current !== null) {
          clearTimeout(notificationTimeoutRef.current);
          notificationTimeoutRef.current = null;
        }
        setSelectedNotification(null);
      }
      return next;
    });
  }, []);

  const toggleKeyboardCapture = useCallback((): void => {
    setIsKeyboardCapturing((prev) => !prev);
  }, []);

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>): void => {
      if (!isKeyboardCapturing || !isPoweredOn) return;

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest(
          'input, textarea, select, [contenteditable="true"], a, [role="button"], [role="textbox"]'
        )
      ) {
        return;
      }

      if (event.key === 'Enter' && target !== event.currentTarget) {
        const isScreenFocusItem =
          target instanceof HTMLElement &&
          target.closest('[data-tv-focus-item]') !== null;
        if (!isScreenFocusItem) return;
      }

      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          navigate('up');
          break;
        case 'ArrowDown':
          event.preventDefault();
          navigate('down');
          break;
        case 'ArrowLeft':
          event.preventDefault();
          navigate('left');
          break;
        case 'ArrowRight':
          event.preventDefault();
          navigate('right');
          break;
        case 'Escape':
          event.preventDefault();
          navigateBack();
          break;
        case 'Enter':
          event.preventDefault();
          selectCurrentItem();
          break;
      }
    },
    [isKeyboardCapturing, isPoweredOn, navigate, navigateBack, selectCurrentItem]
  );

  const demoStatus: TVDemoStatus = {
    focusedArea: !isPoweredOn
      ? 'Standby'
      : focusState.zone === 'carousel'
        ? 'Movie carousel'
        : 'Screen navigation',
    focusedItem: !isPoweredOn
      ? 'Display off'
      : focusState.zone === 'carousel'
        ? activeMovie.title
        : TV_NAV_LABELS[focusState.navSection],
    lastAction,
  };

  return {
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
  };
}
