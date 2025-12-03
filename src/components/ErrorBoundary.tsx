import { Component, ReactNode, ErrorInfo } from 'react';
import { TriangleAlert } from 'lucide-react';

interface Props {
  children: ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  showStack: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      showStack: false,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      showStack: false,
    });

    if (this.props.onReset) {
      this.props.onReset();
    } else {
      window.location.reload();
    }
  };

  toggleStack = () => {
    this.setState((prev) => ({ showStack: !prev.showStack }));
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-secondary-50 dark:bg-secondary-900 px-4">
          <div className="max-w-md w-full">
            <div className="card p-8">
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-danger-100 dark:bg-danger-900/20 mb-4">
                  <TriangleAlert className="h-6 w-6 text-danger-600" />
                </div>
                <h2 className="text-2xl font-bold text-secondary-900 dark:text-secondary-100 mb-2">
                  Something went wrong
                </h2>
                <p className="text-secondary-600 dark:text-secondary-400 mb-6">
                  {this.state.error?.message || 'An unexpected error occurred'}
                </p>

                <div className="space-y-3">
                  <button
                    onClick={this.handleReset}
                    className="btn-primary w-full"
                  >
                    Retry
                  </button>

                  {this.state.errorInfo && (
                    <button
                      onClick={this.toggleStack}
                      className="btn-secondary w-full text-sm"
                    >
                      {this.state.showStack ? 'Hide' : 'Show'} error details
                    </button>
                  )}
                </div>

                {this.state.showStack && this.state.errorInfo && (
                  <div className="mt-6 text-left">
                    <div className="bg-secondary-100 dark:bg-secondary-800 p-4 rounded-lg overflow-auto max-h-64">
                      <pre className="text-xs text-secondary-800 dark:text-secondary-200 whitespace-pre-wrap">
                        {this.state.error?.stack}
                        {'\n\n'}
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
