import { Component, type ErrorInfo, type ReactNode } from 'react';
import ErrorComponent from './error';

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
  onRetry?: () => void;
  onReset?: () => void;
};

type State = {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
};

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });

    console.error('Unexpected error:', { error, errorInfo });
  }

  resetError = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  handleRetry = () => {
    console.log('handleRetry', this.props, this.props.onRetry);
    this.props.onRetry?.();
    this.resetError();
  };

  handleReset = () => {
    this.props.onReset?.();
    this.resetError();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <ErrorComponent
          title='Произошла ошибка приложения'
          message={this.state.error?.message || 'Неизвестная ошибка'}
          onRetry={this.handleRetry}
          onReset={this.handleReset}
          className='min-h-screen flex items-center justify-center'
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
