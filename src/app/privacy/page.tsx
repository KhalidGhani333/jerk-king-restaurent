import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = { title: "Privacy Policy - Jerk King" };

export default function PrivacyPage() {
  return (
    <LegalPageShell label="Privacy" title="Privacy Policy">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-charcoal/45">
        Last updated: January 2026 (demo copy)
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Information We Collect
      </h2>
      <p className="mt-3">
        When you use jerkking.com, we may collect information you provide
        directly - such as your name, email and phone number when you place
        an order, request catering, apply for a franchise or contact us -
        along with basic device and usage information collected
        automatically, like pages visited and general location for finding
        your nearest restaurant.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        How We Use Information
      </h2>
      <p className="mt-3">
        We use this information to respond to inquiries, process catering and
        franchise requests, route you to the correct restaurant and ordering
        platform, and improve the site. We do not sell your personal
        information.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Cookies &amp; Tracking
      </h2>
      <p className="mt-3">
        We use essential cookies to keep the site functioning and, where
        enabled, analytics cookies to understand how visitors use the site.
        You can control cookies through your browser settings.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Third-Party Ordering Platforms
      </h2>
      <p className="mt-3">
        When you place an order, you may be directed to a third-party
        delivery platform (such as Uber Eats, DoorDash or Skip). Those
        platforms have their own privacy policies governing the information
        you provide to them.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Your Rights
      </h2>
      <p className="mt-3">
        You can request access to, correction of, or deletion of your
        personal information by contacting us using the details on our{" "}
        <a href="/contact" className="text-green underline underline-offset-2">
          Contact page
        </a>
        .
      </p>

      <p className="mt-10 border-t border-charcoal/10 pt-6 font-body text-sm text-charcoal/50">
        This is demo copy for a frontend build, not a legally reviewed
        policy. A finalized privacy policy will replace this page before
        launch.
      </p>
    </LegalPageShell>
  );
}
