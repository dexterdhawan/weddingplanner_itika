import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred while rendering this view.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E5DAC9] p-8 text-center">
            <h2 className="font-display text-3xl text-[#5C1022] mb-3">Something went wrong</h2>
            <p className="text-sm text-[#665156] mb-6 leading-relaxed">
              We ran into a temporary issue loading this page. Your saved wedding data in the cloud remains safe.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#5C1022] text-white text-sm font-medium hover:bg-[#460B19] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
