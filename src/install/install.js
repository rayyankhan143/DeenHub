// "Add DeenHub to your phone": works out how this device installs apps
// and keeps Android's install offer so a button can show it later.
import { useEffect, useState } from "react";

let deferred = null; // Android/desktop Chrome's install offer, saved for our button
const listeners = new Set();
const notify = () => listeners.forEach((f) => f());

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); // we show our own, nicer button instead
    deferred = e;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    try { localStorage.setItem("deenhub_installed", "1"); } catch { /* ignore */ }
    notify();
  });
}

export function isStandalone() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
}

// Which instructions to show.
export function platform() {
  const ua = navigator.userAgent || "";
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios) {
    // On iPhone only Safari (and since iOS 16.4 other browsers' share menus) can add to Home Screen.
    const otherBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    return otherBrowser ? "ios-other" : "ios";
  }
  if (/Android/.test(ua)) return /SamsungBrowser/.test(ua) ? "samsung" : "android";
  return "desktop";
}

export function useInstall() {
  const [, force] = useState(0);
  useEffect(() => {
    const f = () => force((n) => n + 1);
    listeners.add(f);
    return () => listeners.delete(f);
  }, []);
  const installed = isStandalone();
  return {
    installed,
    canPrompt: !!deferred,
    platform: platform(),
    // Opens the phone's own "Install app" box. Returns true if they said yes.
    async prompt() {
      if (!deferred) return false;
      const e = deferred;
      deferred = null;
      e.prompt();
      const choice = await e.userChoice.catch(() => null);
      notify();
      return choice?.outcome === "accepted";
    },
  };
}

// The banner can be hidden for two weeks.
const SNOOZE = "deenhub_install_snooze";
export function snoozed() {
  try { return Date.now() < Number(localStorage.getItem(SNOOZE) || 0); } catch { return false; }
}
export function snooze(days = 14) {
  try { localStorage.setItem(SNOOZE, String(Date.now() + days * 864e5)); } catch { /* ignore */ }
}
