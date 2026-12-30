import React, { useEffect } from "react";

function Toast({ message, actionLabel, onAction, onDismiss, duration = 5000 }) {
  useEffect(() => {
    if (!message || duration <= 0) return undefined;
    const timer = setTimeout(() => {
      onDismiss();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onDismiss]);

  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="toast-message">{message}</span>
      <div className="toast-actions">
        {actionLabel && onAction && (
          <button
            type="button"
            className="btn btn-sm toast-action-btn"
            onClick={onAction}
          >
            {actionLabel}
          </button>
        )}
        <button
          type="button"
          className="btn btn-ghost btn-sm toast-dismiss-btn"
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

export default Toast;
