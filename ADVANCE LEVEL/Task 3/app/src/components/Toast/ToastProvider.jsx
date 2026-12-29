import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import "../../styles/tokens.css";
import Toast from "./Toast.jsx";
import "./ToastProvider.css";

const ToastContext = createContext(null);

let counter = 0;

/**
 * Toast host. Owns a polite live region so every toast is announced once, and
 * keeps a queue with independent auto-dismiss timers. The region is permanently
 * mounted (an empty live region exists before the first message), which is what
 * makes announcements reliable across browsers.
 *
 * Usage:
 *   const toast = useToast();
 *   toast.success("Added to cart", "iPhone 15 Pro Max");
 */
export function ToastProvider({ children, position = "bottom-right", duration = 4500, max = 4 }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  /* Two-step dismissal: mark the toast as leaving so it can animate out, then
     drop it from state when the Toast reports it has finished. */
  const dismiss = useCallback((id) => {
    setToasts((current) =>
      current.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast))
    );
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const remove = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (toast) => {
      counter += 1;
      const id = `sg-toast-${counter}`;
      const entry = typeof toast === "string" ? { title: toast } : toast;
      setToasts((current) => [...current.slice(-(max - 1)), { id, duration, ...entry }]);
      if (entry.duration !== 0) {
        const timer = setTimeout(() => dismiss(id), entry.duration || duration);
        timers.current.set(id, timer);
      }
      return id;
    },
    [dismiss, duration, max]
  );

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => clearTimeout(timer));
      pending.clear();
    };
  }, []);

  const api = useMemo(
    () => ({
      push,
      dismiss,
      success: (title, content, options) => push({ ...options, title, children: content, variant: "success" }),
      error: (title, content, options) => push({ ...options, title, children: content, variant: "error" }),
      warning: (title, content, options) => push({ ...options, title, children: content, variant: "warning" }),
      info: (title, content, options) => push({ ...options, title, children: content, variant: "info" }),
    }),
    [dismiss, push]
  );

  const viewport =
    typeof document === "undefined"
      ? null
      : createPortal(
          <div
            className={`sg-toastViewport sg-toastViewport--${position}`}
            role="region"
            aria-label="Notifications"
          >
            <div aria-live="polite" aria-atomic="false" className="sg-toastViewport__live">
              {toasts.map((toast) => (
                <Toast
                  key={toast.id}
                  {...toast}
                  onClose={() => dismiss(toast.id)}
                  onExited={() => remove(toast.id)}
                />
              ))}
            </div>
          </div>,
          document.body
        );

  return (
    <ToastContext.Provider value={api}>
      {children}
      {viewport}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside a <ToastProvider>");
  }
  return context;
}

export default ToastProvider;
