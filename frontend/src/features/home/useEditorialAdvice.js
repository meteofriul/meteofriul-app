import { useEffect, useMemo, useState } from "react";
import { EMPTY_EDITORIAL_ADVICE, fetchEditorialAdvice } from "../../services/editorialAdvice";

export function useEditorialAdvice({ enabled = true } = {}) {
  const activation = useMemo(() => enabled ? {} : null, [enabled]);
  const [snapshot, setSnapshot] = useState({ activation: null, result: EMPTY_EDITORIAL_ADVICE });

  useEffect(() => {
    if (!enabled) return undefined;
    let current = true;
    let pending = false;
    let boundaryTimer;
    let requestId = 0;
    const refresh = async () => {
      if (globalThis.document?.visibilityState === "hidden") return;
      if (pending) return;
      pending = true;
      const selectedRequest = ++requestId;
      const result = await fetchEditorialAdvice();
      pending = false;
      if (!current || selectedRequest !== requestId) return;
      setSnapshot({ activation, result });
      globalThis.clearTimeout(boundaryTimer);
      if (result.nextChangeAt) {
        boundaryTimer = globalThis.setTimeout(refresh,
          Math.max(1000, Math.min(result.nextChangeAt - Date.now() + 250, 2147483647)));
      }
    };
    const foreground = () => {
      if (globalThis.document?.visibilityState === "hidden") return;
      setSnapshot((previous) => previous.activation === activation
        && previous.result.item
        && Date.parse(previous.result.item.endAt) <= Date.now()
        ? { activation, result: EMPTY_EDITORIAL_ADVICE }
        : previous);
      void refresh();
    };
    void refresh();
    const interval = globalThis.setInterval(refresh, 15 * 60 * 1000);
    globalThis.addEventListener?.("focus", foreground);
    globalThis.document?.addEventListener?.("visibilitychange", foreground);
    return () => {
      current = false;
      globalThis.clearInterval(interval);
      globalThis.clearTimeout(boundaryTimer);
      globalThis.removeEventListener?.("focus", foreground);
      globalThis.document?.removeEventListener?.("visibilitychange", foreground);
    };
  }, [activation, enabled]);

  const item = snapshot.activation === activation ? snapshot.result.item : null;
  return enabled ? item : null;
}
