// "Install the app" helpers. On Android (Chrome, Edge, Samsung) the browser
// fires `beforeinstallprompt`, which we keep so our own button can open the
// real install box. iPhone has no such event: people use Share → Add to Home
// Screen, so we show those steps instead.
import { useEffect, useState } from "react";

let deferred = null;
const listeners = new Set();
const tell = () => listeners.forEach((f) => f());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; tell(); });
  window.addEventListener("appinstalled", () => { deferred = null; try { localStorage.setItem("deenhub_installed", "1"); } catch { /* ignore */ } tell(); });
}

export function isInstalled() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

export function platform() {
  const ua = navigator.userAgent || "";
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios) return /CriOS|FxiOS|EdgiOS/.test(ua) ? "ios-other" : "ios";
  if (/Android/.test(ua)) return "android";
  return "desktop";
}

export function useInstall() {
  const [, bump] = useState(0);
  useEffect(() => { const f = () => bump((n) => n + 1); listeners.add(f); return () => listeners.delete(f); }, []);
  return {
    installed: isInstalled(),
    canPrompt: !!deferred,
    platform: platform(),
    async prompt() {
      if (!deferred) return false;
      const e = deferred;
      deferred = null;
      e.prompt();
      const { outcome } = await e.userChoice.catch(() => ({ outcome: "dismissed" }));
      tell();
      return outcome === "accepted";
    },
  };
}

const HIDE_KEY = "deenhub_install_hidden";
export const bannerHidden = () => { try { return Date.now() < Number(localStorage.getItem(HIDE_KEY) || 0); } catch { return false; } };
export const hideBanner = (days = 14) => { try { localStorage.setItem(HIDE_KEY, String(Date.now() + days * 864e5)); } catch { /* ignore */ } };
