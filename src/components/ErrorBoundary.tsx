'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Portfolio render error:', error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-6 text-center text-[var(--text-primary)]">
          <div className="max-w-md space-y-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 shadow-lg">
            <span className="inline-block font-mono text-xs uppercase tracking-widest text-[var(--accent-primary)]">
              Render Error
            </span>
            <h1 className="font-display text-2xl font-bold">Something went wrong.</h1>
            <p className="text-sm text-[var(--text-secondary)]">
              An unexpected display error occurred. Reload the page to restore the portfolio.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-contrast)] hover:opacity-90 cursor-pointer"
            >
              Reload
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
