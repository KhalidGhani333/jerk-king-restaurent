import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = { title: "Terms of Use - Jerk King" };

export default function TermsPage() {
  return (
    <LegalPageShell label="Terms" title="Terms of Use">
      <p className="font-mono text-xs uppercase tracking-[0.08em] text-charcoal/45">
        Last updated: January 2026 (demo copy)
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Acceptance of Terms
      </h2>
      <p className="mt-3">
        By accessing jerkking.com, you agree to these terms of use. If you do
        not agree, please do not use the site.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Use of the Site
      </h2>
      <p className="mt-3">
        This site is provided to help you browse our menu, find a Jerk King
        location, request catering or franchising information, and place
        orders through our third-party ordering partners. You agree to use
        the site only for lawful purposes.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Ordering &amp; Availability
      </h2>
      <p className="mt-3">
        Menus, prices, availability and ordering platforms may vary by
        location and are subject to change without notice. Orders are
        fulfilled by the individual restaurant and its delivery partners, not
        by this website directly.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Intellectual Property
      </h2>
      <p className="mt-3">
        The Jerk King name, logo and all site content are the property of
        Jerk King and may not be used without permission.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Limitation of Liability
      </h2>
      <p className="mt-3">
        Jerk King is not liable for issues arising from third-party ordering
        or delivery platforms, including order accuracy, timing or delivery
        service.
      </p>

      <h2 className="mt-8 font-display text-xl font-extrabold uppercase tracking-tight">
        Changes to These Terms
      </h2>
      <p className="mt-3">
        We may update these terms from time to time. Continued use of the
        site after changes are posted constitutes acceptance of the revised
        terms.
      </p>

      <p className="mt-10 border-t border-charcoal/10 pt-6 font-body text-sm text-charcoal/50">
        This is demo copy for a frontend build, not legally reviewed terms. A
        finalized version will replace this page before launch.
      </p>
    </LegalPageShell>
  );
}
