"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const CONSENT_KEY = "rmha-consent-v1";

function hasAnalyticsConsent(): boolean {
  try {
    const val = localStorage.getItem(CONSENT_KEY);
    return Boolean(val && val !== "rejected");
  } catch {
    return false;
  }
}

function sendPageView(pathname: string) {
  if (!hasAnalyticsConsent()) return;

  const payload = JSON.stringify({ event: "page_view", path: pathname });
  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    const blob = new Blob([payload], { type: "application/json" });
    navigator.sendBeacon("/api/telemetry", blob);
  } else {
    fetch("/api/telemetry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }
}

export function TelemetryTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    sendPageView(pathname);

    function onConsent() {
      if (pathname) sendPageView(pathname);
    }
    window.addEventListener("rmha-consent-accepted", onConsent);
    return () => window.removeEventListener("rmha-consent-accepted", onConsent);
  }, [pathname]);

  return null;
}
