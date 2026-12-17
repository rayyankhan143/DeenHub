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

// Links opened from WhatsApp, Facebook or Instagram open inside that app's own
// small browser, which can't install apps. Spot it so we can send people to
// Chrome (Android) or Safari (iPhone) first.
export function inAppBrowser() {
  if (typeof navigator === "undefined") return "";
  const ua = navigator.userAgent || "";
  if (/WhatsApp/i.test(ua)) return "WhatsApp";
  if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return "Facebook";
  if (/Instagram/i.test(ua)) return "Instagram";
  if (/Snapchat|Line\/|TikTok|musical_ly|Twitter/i.test(ua)) return "this app";
  if (/Android/.test(ua) && /; wv\)/.test(ua)) return "this app";
  return "";
}

// Android: a link that opens this same page in Chrome.
export function chromeIntentUrl() {
  const { host, pathname, search, hash } = window.location;
  return `intent://${host}${pathname}${search}${hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(window.location.href)};end`;
}

// Share DeenNest with family and friends: the phone's share sheet where there
// is one, otherwise straight to WhatsApp.
export const SHARE_TEXT = "Assalamu alaikum! I'm using DeenNest: Quran, Hadith, prayer times, duas and stories of the Prophets. Free, no ads. قرآن، حدیث، نماز کے اوقات، سب ایک جگہ اور مفت۔";
export async function shareApp(url = window.location.origin + "/") {
  if (navigator.share) {
    try { await navigator.share({ title: "DeenNest", text: SHARE_TEXT, url }); return "shared"; }
    catch (e) { if (e?.name === "AbortError") return "cancelled"; }
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(SHARE_TEXT + "\n" + url)}`, "_blank", "noopener");
  return "whatsapp";
}
export const whatsappLink = (url) => `https://wa.me/?text=${encodeURIComponent(SHARE_TEXT + "\n" + (url || window.location.origin + "/"))}`;
