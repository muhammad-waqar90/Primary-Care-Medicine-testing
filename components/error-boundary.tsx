'use client';

import { Component, ReactNode } from 'react';
import styles from './error-boundary.module.css';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // TODO: Send to error reporting service (e.g., Sentry)
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div
            className={`flex flex-col items-center justify-center min-h-[200px] py-12 ${styles.container}`}
          >
            <h2 className={styles.title}>Something went wrong</h2>
            <p className={styles.message}>
              We encountered an error loading this section. Please try refreshing the page.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className={`text-white cursor-pointer ${styles.retryButton}`}
            >
              Try Again
            </button>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
