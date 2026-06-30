"use client";

import * as React from "react";

type ToastVariant = "default" | "destructive";
type Toast = { id?: string; title: string; description?: string; variant?: ToastVariant };
type ToastContextValue = (t: Toast) => void;

const ToastContext = React.createContext<ToastContextValue | null>(null);

interface ToastItem extends Toast {
  id: string;
  visible: boolean;
}

const listeners = new Set<(items: ToastItem[]) => void>();
let items: ToastItem[] = [];

function notify() {
  for (const l of listeners) l([...items]);
}

export function toast(t: Toast) {
  const id = Math.random().toString(36).slice(2);
  items = [...items, { ...t, id, visible: true }];
  notify();
  setTimeout(() => {
    items = items.map((i) => (i.id === id ? { ...i, visible: false } : i));
    notify();
    setTimeout(() => {
      items = items.filter((i) => i.id !== id);
      notify();
    }, 250);
  }, 3500);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<ToastItem[]>(items);

  React.useEffect(() => {
    const listener = (next: ToastItem[]) => setState(next);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex w-[340px] max-w-[90vw] flex-col gap-2">
        {state.map((t) => (
          <div
            key={t.id}
            className={`rounded-lg border p-3 shadow-lg transition-all ${
              t.variant === "destructive"
                ? "bg-destructive text-destructive-foreground border-destructive/40"
                : "bg-card text-foreground"
            } ${t.visible ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"}`}
          >
            <p className="text-sm font-medium">{t.title}</p>
            {t.description && <p className="mt-1 text-xs opacity-80">{t.description}</p>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  return ctx ?? toast;
}
