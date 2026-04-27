import { Component } from 'react';

import { logger } from '@/utils/logger';

import ErrorView from './ErrorView';

import type { ErrorInfo, ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

type State = {
  error: Error | null;
};

/**
 * Root-level error boundary.
 *
 * React still requires a class component for `componentDidCatch` /
 * `getDerivedStateFromError`. We keep this one tiny and delegate the actual
 * UI to the function-component {@link ErrorView}.
 */
class ErrorBoundary extends Component<Props, State> {
  public override state: State = { error: null };

  public static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('ErrorBoundary', error.message, info.componentStack);
  }

  private readonly handleReset = (): void => {
    this.setState({ error: null });
  };

  public override render(): ReactNode {
    const { error } = this.state;
    if (error) {
      return <ErrorView message={error.message} onRetry={this.handleReset} />;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
