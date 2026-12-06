import type { Metadata } from "next";
import { assetUrl } from "../../lib/static-assets";

export const metadata: Metadata = { title: "Privacy · Pseudoku" };

export default function PrivacyPage() {
  return (
    <main className="privacy-page" aria-labelledby="privacy-heading">
      <a href={assetUrl("")}>Back to Pseudoku</a>
      <p className="privacy-date">Last updated 2 November 2026</p>
      <h1 id="privacy-heading">Privacy statement</h1>
      <p>This statement covers Pseudoku at pseudoku.duckdns.org. The site is maintained by Vu Minh Nguyen.</p>

      <section aria-labelledby="analytics-heading">
        <h2 id="analytics-heading">Website analytics</h2>
        <p>We use Personal HQ Analytics to understand visits and improve the website. It records aggregate usage information such as page addresses, referring sites, visit times, approximate location, browser, operating system and device type. Personal HQ uses a request-derived visitor hash that expires after 24 hours; it does not use analytics cookies or track you across websites.</p>
        <p>We remove query strings and fragments from page addresses before sending analytics. We send page views only, without custom events, puzzle contents, images or form values.</p>
        <p>Your browser’s Do Not Track or Global Privacy Control preference disables analytics here when enabled. This check happens silently. You can also block the analytics script using browser extensions. Read <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel’s analytics privacy information</a> for more details.</p>
      </section>

      <section aria-labelledby="storage-heading">
        <h2 id="storage-heading">Puzzles, images and browser storage</h2>
        <p>Puzzle selection, validation, solving, hints and image parsing run locally in your browser. Images you select stay on your device. There are no accounts or cloud saves.</p>
        <p>Pseudoku saves your board, solve progress, settings and theme preference in this browser’s local storage. You can remove them by clearing this site’s browser data. Share links include puzzle data in the URL; anyone you send a link to can open that puzzle.</p>
      </section>

      <section aria-labelledby="hosting-heading">
        <h2 id="hosting-heading">Hosting and external links</h2>
        <p>Vercel hosts this website and processes request information, including IP addresses, to deliver and secure it. Hosting records are separate from the aggregate analytics described above. See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel’s privacy policy</a>. Following links to other services brings you under those services’ privacy policies.</p>
      </section>

      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <p>For privacy questions, contact Vu Minh Nguyen at <a href="mailto:vuminh25625@gmail.com">vuminh25625@gmail.com</a>. If you email us, we receive your email address and message to respond to your request.</p>
      </section>
    </main>
  );
}
