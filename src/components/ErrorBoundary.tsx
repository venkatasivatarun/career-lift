import React, { Component, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F5F3FF] px-6 py-12">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center">
            <div className="w-12 h-12 mx-auto rounded-lg bg-red-50 flex items-center justify-center text-red-600 mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-semibold text-[#111827] mb-2">Something went wrong</h1>
            <p className="text-sm text-slate-600 mb-6 break-words">
              {this.state.message.length > 220
                ? 'We hit a data or permission error. Please reload and sign in again.'
                : this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7057E8] text-white text-sm font-medium hover:bg-[#5B43D6] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reload CareerLift
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
