import { useApp } from '../lib/state';
import { CheckCircleIcon, InfoIcon, WarningIcon, XIcon } from './Icons';

export function Toasts() {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.tone}`}>
          {t.tone === 'error' ? <WarningIcon size={16} /> : t.tone === 'info' ? <InfoIcon size={16} /> : <CheckCircleIcon size={16} />}
          <span>{t.message}</span>
          <button className="icon-btn" style={{ marginLeft: 'auto', width: 24, height: 24 }} onClick={() => dismissToast(t.id)} aria-label="Dismiss">
            <XIcon size={13} />
          </button>
        </div>
      ))}
    </div>
  );
}
