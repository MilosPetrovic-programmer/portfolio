import type {
  TVMovieItem,
  TVNavSection,
  KeyAction,
} from '@/types/smart-tv';

export const POPULAR_MOVIES: readonly TVMovieItem[] = [
  {
    id: 'movie-venom',
    title: 'Venom: The Last Dance',
    overview:
      'Eddie and Venom are on the run. Hunted by both of their worlds and with the net closing in, the duo are forced into a devastating decision that will bring the curtains down on their final dance.',
    genre: 'Action • Sci-Fi • Adventure',
    year: 2024,
    rating: '4.8 ★',
    duration: '1h 50m',
    badge: 'TRENDING #1',
    backdropGradient: 'from-purple-950/90 via-slate-950/80 to-slate-950',
    accentColor: 'border-purple-500 shadow-purple-500/30 text-purple-400',
    tag: 'ULTRA HD 4K',
  },
  {
    id: 'movie-wild-robot',
    title: 'The Wild Robot',
    overview:
      'After a shipwreck, an intelligent robot named Roz is stranded on an uninhabited island. To survive the harsh environment, Roz bonds with the island\'s animals and cares for an orphaned baby goose.',
    genre: 'Animation • Sci-Fi • Family',
    year: 2024,
    rating: '4.9 ★',
    duration: '1h 42m',
    badge: 'CRITICS CHOICE',
    backdropGradient: 'from-emerald-950/90 via-teal-950/80 to-slate-950',
    accentColor: 'border-emerald-500 shadow-emerald-500/30 text-emerald-400',
    tag: 'DOLBY VISION',
  },
  {
    id: 'movie-transformers',
    title: 'Transformers One',
    overview:
      'The untold origin story of Optimus Prime and Megatron, better known as sworn enemies, but once were friends bonded like brothers who changed the fate of Cybertron forever.',
    genre: 'Animation • Sci-Fi • Action',
    year: 2024,
    rating: '4.7 ★',
    duration: '1h 44m',
    badge: 'ORIGIN STORY',
    backdropGradient: 'from-amber-950/90 via-orange-950/80 to-slate-950',
    accentColor: 'border-amber-500 shadow-amber-500/30 text-amber-400',
    tag: 'IMAX ENHANCED',
  },
  {
    id: 'movie-terrifier',
    title: 'Terrifier 3',
    overview:
      'Art the Clown is set to unleash chaos on the unsuspecting residents of Miles County as they peacefully fall asleep on Christmas Eve.',
    genre: 'Horror • Thriller',
    year: 2024,
    rating: '4.6 ★',
    duration: '2h 05m',
    badge: 'BOX OFFICE HIT',
    backdropGradient: 'from-red-950/90 via-rose-950/80 to-slate-950',
    accentColor: 'border-rose-500 shadow-rose-500/30 text-rose-400',
    tag: 'UNRATED',
  },
  {
    id: 'movie-alien-romulus',
    title: 'Alien: Romulus',
    overview:
      'While scavenging the deep ends of a derelict space station, a group of young space colonizers come face to face with the most terrifying life form in the universe.',
    genre: 'Sci-Fi • Horror • Thriller',
    year: 2024,
    rating: '4.8 ★',
    duration: '1h 59m',
    badge: 'SCI-FI MASTERPIECE',
    backdropGradient: 'from-cyan-950/90 via-blue-950/80 to-slate-950',
    accentColor: 'border-cyan-500 shadow-cyan-500/30 text-cyan-400',
    tag: 'HDR10+',
  },
  {
    id: 'movie-deadpool',
    title: 'Deadpool & Wolverine',
    overview:
      'A listless Wade Wilson toils in civilian life with his days as the morally flexible mercenary, Deadpool, behind him. But when his homeworld faces an existential threat, Wade must reluctantly suit-up again with an even more reluctant Wolverine.',
    genre: 'Action • Comedy • Marvel',
    year: 2024,
    rating: '4.9 ★',
    duration: '2h 07m',
    badge: 'GLOBAL SMASH',
    backdropGradient: 'from-yellow-950/90 via-red-950/80 to-slate-950',
    accentColor: 'border-yellow-500 shadow-yellow-500/30 text-yellow-400',
    tag: 'BLOCKBUSTER',
  },
];

export interface TVFocusState {
  readonly zone: 'carousel' | 'nav';
  readonly movieIndex: number;
  readonly navSection: TVNavSection;
}

export type TVNavigationOrientation = 'horizontal' | 'vertical';

export function calculateNextTVFocus(
  current: TVFocusState,
  direction: Exclude<KeyAction, 'enter'>,
  movieCount: number,
  navigationOrientation: TVNavigationOrientation = 'vertical'
): TVFocusState {
  if (direction === 'back') {
    return {
      ...current,
      zone: current.zone === 'carousel' ? 'nav' : 'carousel',
    };
  }

  if (current.zone === 'carousel') {
    switch (direction) {
      case 'left':
        if (
          current.movieIndex === 0 &&
          navigationOrientation === 'vertical'
        ) {
          return { ...current, zone: 'nav' };
        }
        return {
          ...current,
          movieIndex: Math.max(0, current.movieIndex - 1),
        };
      case 'right':
        return {
          ...current,
          movieIndex: Math.min(movieCount - 1, current.movieIndex + 1),
        };
      case 'up':
        return navigationOrientation === 'horizontal'
          ? { ...current, zone: 'nav' }
          : current;
      case 'down':
        return current;
    }
  }

  // Zone is 'nav'
  const navSections: readonly TVNavSection[] = ['home', 'movies', 'tv', 'settings'];
  const currentIndex = navSections.indexOf(current.navSection);

  if (navigationOrientation === 'horizontal') {
    switch (direction) {
      case 'left':
        return {
          ...current,
          navSection: navSections[Math.max(0, currentIndex - 1)] ?? 'home',
        };
      case 'right':
        return {
          ...current,
          navSection:
            navSections[Math.min(navSections.length - 1, currentIndex + 1)] ??
            'settings',
        };
      case 'down':
        return { ...current, zone: 'carousel' };
      case 'up':
        return current;
    }
  }

  switch (direction) {
    case 'up':
      return {
        ...current,
        navSection: navSections[Math.max(0, currentIndex - 1)] ?? 'home',
      };
    case 'down':
      return {
        ...current,
        navSection:
          navSections[Math.min(navSections.length - 1, currentIndex + 1)] ??
          'settings',
      };
    case 'right':
      return { ...current, zone: 'carousel' };
    case 'left':
      return current;
  }
}
