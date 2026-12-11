import { describe, it, expect } from 'vitest';
import {
  calculateNextTVFocus,
  POPULAR_MOVIES,
  type TVFocusState,
} from './spatialNavigationEngine';

describe('calculateNextTVFocus', () => {
  it('navigates right within the popular movies carousel', () => {
    const current: TVFocusState = { zone: 'carousel', movieIndex: 0, navSection: 'home' };
    const next = calculateNextTVFocus(current, 'right', POPULAR_MOVIES.length);
    expect(next.movieIndex).toBe(1);
    expect(next.zone).toBe('carousel');
  });

  it('clamps at right boundary of movie carousel', () => {
    const current: TVFocusState = {
      zone: 'carousel',
      movieIndex: POPULAR_MOVIES.length - 1,
      navSection: 'home',
    };
    const next = calculateNextTVFocus(current, 'right', POPULAR_MOVIES.length);
    expect(next.movieIndex).toBe(POPULAR_MOVIES.length - 1);
  });

  it('navigates left from movieIndex 0 into the left vertical nav bar', () => {
    const current: TVFocusState = { zone: 'carousel', movieIndex: 0, navSection: 'home' };
    const next = calculateNextTVFocus(current, 'left', POPULAR_MOVIES.length);
    expect(next.zone).toBe('nav');
  });

  it('navigates down inside vertical nav bar', () => {
    const current: TVFocusState = { zone: 'nav', movieIndex: 0, navSection: 'home' };
    const next = calculateNextTVFocus(current, 'down', POPULAR_MOVIES.length);
    expect(next.navSection).toBe('movies');
  });

  it('navigates right from vertical nav bar back into the movie carousel', () => {
    const current: TVFocusState = { zone: 'nav', movieIndex: 2, navSection: 'movies' };
    const next = calculateNextTVFocus(current, 'right', POPULAR_MOVIES.length);
    expect(next.zone).toBe('carousel');
    expect(next.movieIndex).toBe(2);
  });

  it('returns from navigation to the previously focused movie on Back', () => {
    const current: TVFocusState = {
      zone: 'nav',
      movieIndex: 3,
      navSection: 'settings',
    };
    const next = calculateNextTVFocus(current, 'back', POPULAR_MOVIES.length);

    expect(next.zone).toBe('carousel');
    expect(next.movieIndex).toBe(3);
    expect(next.navSection).toBe('settings');
  });

  it('returns from a movie to the previously focused navigation item on Back', () => {
    const current: TVFocusState = {
      zone: 'carousel',
      movieIndex: 2,
      navSection: 'tv',
    };
    const next = calculateNextTVFocus(current, 'back', POPULAR_MOVIES.length);

    expect(next.zone).toBe('nav');
    expect(next.movieIndex).toBe(2);
    expect(next.navSection).toBe('tv');
  });
});
