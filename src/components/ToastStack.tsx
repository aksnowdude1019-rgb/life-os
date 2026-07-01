import { useEffect } from 'react';
import type { LevelUp } from '../hooks/useLifeOS';

const AUTO_DISMISS_MS = 4000;

interface ToastStackProps {
  toasts: LevelUp[];
  onDismiss: (id: string) => void;
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function Toast({
  toast,
  onDismiss,
}: {
  toast: LevelUp;
  onDismiss: (id: string) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <button
      onClick={() => onDismiss(toast.id)}
      className="pointer-events-auto flex animate-toast-in items-center gap-3 rounded-xl border bg-panelraised px-4 py-3 text-left shadow-xl"
      style={{
        borderColor: `${toast.accent}80`,
        boxShadow: `0 0 24px ${toast.accent}33`,
      }}
    >
      <span aria-hidden className="text-xl">
        ⬆️
      </span>
      <div>
        <p className="stat text-xs font-semibold" style={{ color: toast.accent }}>
          LEVEL UP
        </p>
        <p className="text-sm text-ink">
          {toast.scope} reached{' '}
          <span className="stat font-semibold">LVL {toast.level}</span>
        </p>
      </div>
    </button>
  );
}
