import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = { title: "Terms of Use - Jerk King" };

export default function TermsPage() {
  return (
    <LegalPageShell label="Terms" title="Terms of Use">
      <p>[PLACEHOLDER - AWAITING CLIENT APPROVAL]</p>
      <p className="mt-4">
        This is a frontend demo build. Full terms of use will be published
        here before launch.
      </p>
    </LegalPageShell>
  );
}
