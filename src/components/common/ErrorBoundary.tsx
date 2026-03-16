import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
  className?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className={`flex flex-col items-center justify-center p-8 bg-black/10 rounded-2xl border border-white/10 ${this.props.className || ''}`}>
          <AlertTriangle className="w-12 h-12 text-yellow-500 mb-4 opacity-80" />
          <h2 className="text-white font-bold mb-2">3D 모델을 불러올 수 없습니다.</h2>
          <p className="text-gray-400 text-sm text-center">
            해당 Spline 디자인의 접근 권한(Public)을 확인해주세요.<br/>
            (403 Forbidden Error)
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
