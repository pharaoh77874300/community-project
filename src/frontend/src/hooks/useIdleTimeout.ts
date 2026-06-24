import { useAppStore } from "@/store/useAppStore";
import { useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";

const IDLE_TIMEOUT_MS = 4 * 60 * 1000; // 4 minutes
const WARNING_BEFORE_MS = 30 * 1000; // 30 seconds before logout
const WARNING_AT_MS = IDLE_TIMEOUT_MS - WARNING_BEFORE_MS; // 3 min 30 sec

const ACTIVITY_EVENTS = [
  "mousemove",
  "keydown",
  "click",
  "touchstart",
  "scroll",
];

export function useIdleTimeout() {
  const navigate = useNavigate();
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const [showWarning, setShowWarning] = useState(false);

  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const warningTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const clearTimers = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
    if (warningTimerRef.current) {
      clearTimeout(warningTimerRef.current);
      warningTimerRef.current = null;
    }
  }, []);

  const performLogout = useCallback(() => {
    clearTimers();
    setShowWarning(false);
    useAppStore.getState().logout();
    navigate({ to: "/login", replace: true });
  }, [clearTimers, navigate]);

  const resetTimers = useCallback(() => {
    if (!isAuthenticated) return;
    clearTimers();
    lastActivityRef.current = Date.now();

    warningTimerRef.current = setTimeout(() => {
      setShowWarning(true);
    }, WARNING_AT_MS);

    idleTimerRef.current = setTimeout(() => {
      performLogout();
    }, IDLE_TIMEOUT_MS);
  }, [isAuthenticated, clearTimers, performLogout]);

  const stayActive = useCallback(() => {
    setShowWarning(false);
    resetTimers();
  }, [resetTimers]);

  useEffect(() => {
    if (!isAuthenticated) {
      clearTimers();
      setShowWarning(false);
      return;
    }

    // Start timers on mount / auth change
    resetTimers();

    const handleActivity = () => {
      // Throttle: only reset if at least 1s has passed since last reset
      const now = Date.now();
      if (now - lastActivityRef.current < 1000) return;
      resetTimers();
    };

    for (const event of ACTIVITY_EVENTS) {
      window.addEventListener(event, handleActivity, { passive: true });
    }

    return () => {
      clearTimers();
      for (const event of ACTIVITY_EVENTS) {
        window.removeEventListener(event, handleActivity);
      }
    };
  }, [isAuthenticated, resetTimers, clearTimers]);

  // ─── Tab-close session expiry ───────────────────────────────────────────────
  // When the user closes the tab or navigates away, clear auth state so the
  // session does not survive a new tab.  We use both beforeunload and
  // visibilitychange for maximum coverage across browsers.
  useEffect(() => {
    if (!isAuthenticated) return;

    const handleBeforeUnload = () => {
      // Synchronous cleanup — no async calls allowed here
      try {
        sessionStorage.removeItem("shubh-erp-session");
        sessionStorage.removeItem("shubh-erp-store");
      } catch {}
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        // Tab is being hidden (could be a switch or a close).  We write a
        // heartbeat timestamp so that if the tab is *reopened* we can detect
        // whether it was a true close or just a switch.
        try {
          sessionStorage.setItem("shubh-erp-heartbeat", String(Date.now()));
        } catch {}
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isAuthenticated]);

  return { showWarning, stayActive, performLogout };
}
