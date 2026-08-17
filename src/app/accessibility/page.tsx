import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = { title: "Accessibility - Jerk King" };

export default function AccessibilityPage() {
  return (
    <LegalPageShell label="Accessibility" title="Accessibility">
      <p>
        We&rsquo;re committed to making jerkking.com usable for everyone.
        This site is built with semantic HTML, keyboard navigation, visible
        focus states and reduced-motion support throughout.
      </p>
      <p className="mt-4">
        If you encounter an accessibility barrier, please{" "}
        <a href="/contact" className="text-green underline underline-offset-2">
          contact us
        </a>{" "}
        and we&rsquo;ll do our best to help, or reach our accessibility team
        directly at{" "}
        <a href="mailto:accessibility@jerkking.com" className="text-green underline underline-offset-2">
          accessibility@jerkking.com
        </a>
        .
      </p>
    </LegalPageShell>
  );
}
