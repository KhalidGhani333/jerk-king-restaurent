import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = { title: "Privacy Policy - Jerk King" };

export default function PrivacyPage() {
  return (
    <LegalPageShell label="Privacy" title="Privacy Policy">
      <p>[PLACEHOLDER - AWAITING CLIENT APPROVAL]</p>
      <p className="mt-4">
        This is a frontend demo build. A full privacy policy covering data
        collection, cookies and third-party ordering platforms will be
        published here before launch.
      </p>
    </LegalPageShell>
  );
}
