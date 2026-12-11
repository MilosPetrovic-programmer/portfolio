import React from 'react';
import { useLayoutEffect, useRef } from 'react';
import { Play, Sparkles, Tv, Home, Film, Settings } from 'lucide-react';
import { cn } from '@/utils/cn';
import type {
  TVMovieItem,
  TVNavSection,
  TVNotification,
} from '@/types/smart-tv';
import type { TVFocusState } from '@/services/tv/spatialNavigationEngine';

export interface TVScreenProps {
  readonly isPoweredOn: boolean;
  readonly movies: readonly TVMovieItem[];
  readonly focusState: TVFocusState;
  readonly activeMovie: TVMovieItem;
  readonly notification: TVNotification | null;
  readonly onMovieClick: (index: number) => void;
  readonly onMovieFocus: (index: number) => void;
  readonly onNavClick: (section: TVNavSection) => void;
  readonly onNavFocus: (section: TVNavSection) => void;
}

const NAV_ITEMS: readonly { id: TVNavSection; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'movies', label: 'Movies', icon: Film },
  { id: 'tv', label: 'TV Shows', icon: Tv },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const POSTER_FOCUS_GUTTER_PX = 6;

export const TVScreen: React.FC<TVScreenProps> = ({
  isPoweredOn,
  movies,
  focusState,
  activeMovie,
  notification,
  onMovieClick,
  onMovieFocus,
  onNavClick,
  onNavFocus,
}) => {
  const posterCarouselRef = useRef<HTMLDivElement>(null);

  useLayoutEffect((): void => {
    if (
      !isPoweredOn ||
      focusState.zone !== 'carousel' ||
      movies[focusState.movieIndex] === undefined
    ) {
      return;
    }

    const carousel = posterCarouselRef.current;
    const focusedPoster = carousel?.querySelector<HTMLButtonElement>(
      `[data-tv-movie-index="${focusState.movieIndex}"]`
    );
    if (!carousel || !focusedPoster) return;

    const carouselRect = carousel.getBoundingClientRect();
    const posterRect = focusedPoster.getBoundingClientRect();
    const visibleLeft =
      carouselRect.left + carousel.clientLeft + POSTER_FOCUS_GUTTER_PX;
    const visibleRight =
      carouselRect.left +
      carousel.clientLeft +
      carousel.clientWidth -
      POSTER_FOCUS_GUTTER_PX;
    let scrollDelta = 0;

    if (posterRect.left < visibleLeft) {
      scrollDelta = posterRect.left - visibleLeft;
    } else if (posterRect.right > visibleRight) {
      scrollDelta = posterRect.right - visibleRight;
    }

    if (scrollDelta === 0) return;

    const currentScrollLeft = carousel.scrollLeft;
    const maxScrollLeft = Math.max(
      0,
      carousel.scrollWidth - carousel.clientWidth
    );
    const targetScrollLeft = Math.min(
      maxScrollLeft,
      Math.max(0, currentScrollLeft + scrollDelta)
    );

    if (targetScrollLeft === currentScrollLeft) return;

    const shouldReduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    carousel.scrollTo({
      left: targetScrollLeft,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }, [focusState.movieIndex, focusState.zone, isPoweredOn, movies]);

  if (!isPoweredOn) {
    return (
      <div role="status" aria-live="polite" className="w-full aspect-video min-h-[164px] max-h-[500px] bg-slate-950 rounded-2xl flex flex-col items-center justify-center text-slate-400 gap-3 border border-slate-800 shadow-2xl">
        <Tv className="w-12 h-12 opacity-40" aria-hidden="true" />
        <span className="text-xs font-mono tracking-widest uppercase">
          Display in Standby • Press Power to Resume
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video min-h-[164px] max-h-[520px] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800/90 shadow-2xl flex flex-col sm:flex-row select-none font-sans">
      {/* Simulated TV navigation bar */}
      <aside className="w-full h-11 shrink-0 bg-slate-950/90 border-b border-slate-800/80 flex flex-row items-center justify-between px-2 sm:w-16 sm:h-auto sm:border-b-0 sm:border-r sm:flex-col sm:justify-start sm:px-0 sm:py-6 sm:gap-6 z-20">
        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-red-600 text-white font-black flex items-center justify-center text-[10px] sm:text-xs tracking-tighter shadow-md">
          TV
        </div>

        <nav aria-label="TV screen navigation" className="flex flex-row gap-1 sm:flex-col sm:gap-4 sm:mt-2">
          {NAV_ITEMS.map((item) => {
            const isNavFocused =
              focusState.zone === 'nav' && focusState.navSection === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavClick(item.id)}
                onFocus={() => onNavFocus(item.id)}
                aria-label={item.label}
                aria-current={isNavFocused ? 'location' : undefined}
                data-tv-focus-item
                data-tv-focus-zone="nav"
                data-tv-nav-section={item.id}
                className={cn(
                  'w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300',
                  isNavFocused
                    ? 'bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/40 ring-2 ring-white/60'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                )}
              >
                <Icon className="w-5 h-5" />
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Viewport Content */}
      <div className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden relative">
        {/* Dynamic Backdrop & Top Hero Banner */}
        <div
          className={cn(
            'relative w-full h-[40%] shrink-0 p-1 sm:h-[58%] sm:p-6 md:p-8 flex flex-col justify-center sm:justify-end gap-1 sm:gap-2 bg-gradient-to-r transition-all duration-500 ease-out',
            activeMovie.backdropGradient
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

          <div className="relative z-10 flex flex-col gap-1 sm:gap-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="text-[9px] sm:text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-red-600/90 text-white shadow-sm">
                {activeMovie.badge}
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-white/90">
                {activeMovie.genre} • {activeMovie.year}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-amber-300">
                {activeMovie.rating}
              </span>
              <span className="hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white/80 border border-white/20">
                {activeMovie.tag}
              </span>
            </div>

            <h4 className="text-base sm:text-2xl md:text-3xl font-black text-white tracking-tight drop-shadow-lg">
              {activeMovie.title}
            </h4>

            <p className="hidden sm:block text-xs text-slate-300 line-clamp-2 max-w-xl leading-relaxed drop-shadow">
              {activeMovie.overview}
            </p>
          </div>

          {notification ? (
            <div
              role="status"
              aria-live="polite"
              className="absolute top-1 right-1 z-20 flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/95 text-white text-[10px] sm:top-4 sm:right-4 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs font-medium shadow-xl animate-in fade-in duration-150"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>
                {notification.type === 'play' ? (
                  <>
                    <span lang="sr-Latn">Pokretanje:</span>{' '}
                    <span lang="en">
                      "{notification.movie.title}" ({notification.movie.rating}) •{' '}
                      {notification.movie.tag}
                    </span>
                  </>
                ) : (
                  <span lang="en">Opening: {notification.label}</span>
                )}
              </span>
            </div>
          ) : null}
        </div>

        {/* Horizontal Posters Carousel: "Popular Movies" */}
        <div className="flex-1 min-h-0 p-1 sm:p-5 bg-slate-950 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-1 mb-0.5 sm:mb-2">
            <h5 className="text-[9px] sm:text-xs font-bold tracking-wider text-slate-400 uppercase font-mono">
              Sample Movies
            </h5>
            <span className="hidden sm:inline text-[10px] font-mono text-slate-400">
              Sample data
            </span>
            <span className="sm:hidden text-[9px] font-mono text-slate-400">
              Swipe for more
            </span>
          </div>

          <div
            ref={posterCarouselRef}
            role="region"
            aria-label="Sample movie carousel"
            className="tv-poster-carousel flex min-h-0 gap-2 sm:gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain px-2 pb-0.5 sm:pb-2"
          >
            {movies.map((movie, index) => {
              const isFocused =
                focusState.zone === 'carousel' && focusState.movieIndex === index;

              return (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => onMovieClick(index)}
                  onFocus={() => onMovieFocus(index)}
                  aria-current={isFocused ? 'true' : undefined}
                  data-tv-focus-item
                  data-tv-focus-zone="carousel"
                  data-tv-movie-index={index}
                  className={cn(
                    'relative shrink-0 w-24 sm:w-44 h-11 sm:h-28 rounded-lg sm:rounded-xl p-1 sm:p-3 text-left flex flex-col justify-between transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 cursor-pointer',
                    isFocused
                      ? 'scale-105 ring-2 ring-primary bg-slate-800/90 shadow-2xl shadow-primary/30 z-10'
                      : 'bg-slate-900/90 border border-slate-800 hover:border-slate-700 opacity-75'
                  )}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-[8px] sm:text-[9px] font-mono px-1 rounded bg-black/40 text-slate-300">
                      {movie.year}
                    </span>
                    {isFocused ? (
                      <Sparkles className="w-3 h-3 text-primary animate-pulse" aria-hidden="true" />
                    ) : null}
                  </div>

                  <div>
                    <p className="text-[9px] sm:text-xs font-bold text-white line-clamp-1">
                      {movie.title}
                    </p>
                    <p className="hidden sm:flex text-[10px] text-slate-400 mt-0.5 items-center justify-between">
                      <span>{movie.duration}</span>
                      <span className="font-semibold text-amber-300">{movie.rating}</span>
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
