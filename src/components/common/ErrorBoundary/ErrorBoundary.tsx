import React from 'react';

export interface ErrorBoundaryProps {
  readonly children: React.ReactNode;
}

export interface ErrorBoundaryState {
  readonly hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application render error', error, info);
  }

  public render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-background px-6 flex items-center justify-center">
          <section
            role="alert"
            className="max-w-lg rounded-xl border border-border bg-surface p-8 text-center"
          >
            <h1 className="text-2xl font-bold text-foreground">
              The portfolio could not be displayed
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              An unexpected application error occurred. Reload the page to try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
            >
              Reload portfolio
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
