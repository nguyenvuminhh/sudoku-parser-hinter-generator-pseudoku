// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import PrivacyPage from "./page";

afterEach(cleanup);

it("explains analytics and local storage with a way back to the puzzle", () => {
  render(<PrivacyPage />);
  expect(screen.getByRole("heading", { name: "Privacy statement" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Website analytics" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Puzzles, images and browser storage" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Back to Pseudoku" })).toHaveAttribute("href", "/");
  expect(screen.getByRole("link", { name: "Vercel’s analytics privacy information" }))
    .toHaveAttribute("href", "https://vercel.com/docs/analytics/privacy-policy");
});
