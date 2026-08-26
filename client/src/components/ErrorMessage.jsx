import { AlertCircle } from 'lucide-react';

export default function ErrorMessage({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div className="alert alert-error shadow-sm rounded-xl max-w-xl mx-auto flex items-start gap-3 bg-error/10 border border-error/20 text-error-content/90 p-4">
      <AlertCircle className="w-5 h-5 text-error mt-0.5 shrink-0" />
      <div className="flex-1 text-sm">
        <h4 className="font-bold text-error">Something went wrong</h4>
        <p className="mt-1 text-error/80">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="btn btn-ghost btn-xs btn-circle hover:bg-error/20 text-error-content/70"
          aria-label="Dismiss error"
          type="button"
        >
          ✕
        </button>
      )}
    </div>
  );
}

