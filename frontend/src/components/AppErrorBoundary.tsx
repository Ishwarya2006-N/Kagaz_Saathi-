import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level error boundary ensuring citizens never see a blank white page or raw stack trace.
 */
export class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Intentionally avoid logging form contents or citizen details.
  }

  handleRecover = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
      window.location.reload();
    } else {
      this.setState({ hasError: false });
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-12 text-[#303846]">
          <div
            role="alert"
            className="max-w-lg rounded-2xl border-2 border-[#E9A23B] bg-[#FFFFFF] p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-1 h-7 w-7 shrink-0 text-[#E9A23B]"
                aria-hidden="true"
              />
              <div>
                <h1 className="text-[24px] font-bold text-[#172B4D]">
                  Something went wrong
                </h1>
                <p className="mt-2 text-[18px] leading-relaxed text-[#303846]">
                  SwarSathi paused safely to protect your information. Reload the
                  page to start fresh cleanly. No personal details are stored.
                </p>
                <button
                  type="button"
                  onClick={this.handleRecover}
                  className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#172B4D] px-5 py-3 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#233E6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
                >
                  <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Reload Safely</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
