import { CheckCircle2, Info, Trash2, X } from 'lucide-react';

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'remove'
            ? Trash2
            : toast.variant === 'info'
            ? Info
            : CheckCircle2;

        const accentClasses =
          toast.variant === 'remove'
            ? 'border-[#C5A46D]/50 bg-[#17233A] text-[#F8F6F0]'
            : toast.variant === 'info'
            ? 'border-[#17233A]/15 bg-white text-[#17233A]'
            : 'border-[#284B3F]/30 bg-[#284B3F] text-[#F8F6F0]';

        const iconColor =
          toast.variant === 'remove'
            ? 'text-[#C5A46D]'
            : toast.variant === 'info'
            ? 'text-[#17233A]'
            : 'text-[#C5A46D]';

        return (
          <div
            key={toast.id}
            role="status"
            className={`animate-toast-in pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg shadow-[#17233A]/15 ${accentClasses}`}
          >
            <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
            <p className="flex-1 text-sm font-medium leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded-md p-0.5 opacity-70 transition hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
