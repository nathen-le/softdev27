import { createContext, useCallback, useContext, useState } from 'react';
import Sticker from './Sticker.jsx';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((toast) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, ...toast }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), toast.duration || 4500);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.badge ? 'toast-badge' : ''}`}>
            {t.badge && <Sticker badge={t.badge} size={56} />}
            <div>
              {t.kicker && <div className="mono small">{t.kicker}</div>}
              <strong>{t.title}</strong>
              {t.body && <div className="small">{t.body}</div>}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
