export type DPadDirection = 'up' | 'down' | 'left' | 'right';

export type KeyAction = DPadDirection | 'enter' | 'back';

export type TVNavSection = 'home' | 'movies' | 'tv' | 'settings';

export interface TVMovieItem {
  readonly id: string;
  readonly title: string;
  readonly overview: string;
  readonly genre: string;
  readonly year: number;
  readonly rating: string;
  readonly duration: string;
  readonly badge?: string;
  readonly backdropGradient: string;
  readonly accentColor: string;
  readonly tag: string;
}

export interface TVDemoStatus {
  readonly focusedArea: 'Movie carousel' | 'Screen navigation' | 'Standby';
  readonly focusedItem: string;
  readonly lastAction: string;
}

export type TVNotification =
  | {
      readonly type: 'play';
      readonly movie: TVMovieItem;
    }
  | {
      readonly type: 'navigation';
      readonly label: string;
    };
