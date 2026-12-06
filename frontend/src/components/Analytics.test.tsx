// @vitest-environment jsdom
// @vitest-environment-options {"url":"https://pseudoku.duckdns.org/"}
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Analytics } from "./Analytics";

const capture = vi.hoisted(() => vi.fn());
vi.mock("@vercel/analytics/next", () => ({ Analytics: (props: unknown) => { capture(props); return null; } }));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
  Reflect.deleteProperty(navigator, "doNotTrack");
  Reflect.deleteProperty(navigator, "globalPrivacyControl");
});

it("removes puzzle query strings and fragments from analytics URLs", () => {
  render(<Analytics />);
  const { beforeSend } = capture.mock.lastCall![0];
  expect(beforeSend({ type: "pageview", url: "https://pseudoku.duckdns.org/?puzzle=secret#board" }))
    .toEqual({ type: "pageview", url: "https://pseudoku.duckdns.org/" });
});

it.each([["doNotTrack", "1"], ["globalPrivacyControl", true]])("respects %s", (key, value) => {
  Object.defineProperty(navigator, key, { configurable: true, value });
  render(<Analytics />);
  expect(capture).not.toHaveBeenCalled();
});
