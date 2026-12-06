"use client";

import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { useEffect, useState } from "react";

export function Analytics() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
    const localPreview = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
    setEnabled(!localPreview && navigator.doNotTrack !== "1" && !privacy.globalPrivacyControl);
  }, []);

  if (!enabled) return null;

  return <VercelAnalytics
    scriptSrc="https://nguyenvuminh.duckdns.org/headquarter/analytics/collect/pseudoku/script.js"
    viewEndpoint="https://nguyenvuminh.duckdns.org/headquarter/analytics/collect/pseudoku/view"
    eventEndpoint="https://nguyenvuminh.duckdns.org/headquarter/analytics/collect/pseudoku/event"
    beforeSend={(event) => {
    const url = new URL(event.url);
    url.search = "";
    url.hash = "";
    return { ...event, url: url.toString() };
  }} />;
}
