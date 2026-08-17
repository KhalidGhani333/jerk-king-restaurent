import type { Metadata } from "next";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = { title: "Nutrition & Allergens - Jerk King" };

export default function NutritionPage() {
  return (
    <LegalPageShell label="Nutrition & Allergens" title="Nutrition & Allergens">
      <p>
        Dietary tags shown on our{" "}
        <a href="/menu" className="text-green underline underline-offset-2">
          menu
        </a>{" "}
        (Vegetarian, Vegan, Gluten-Free, Dairy-Free) are a general guide. A
        full nutritional breakdown by item and location is being finalized
        with our kitchen team and will be published here.
      </p>
      <p className="mt-4">
        Our kitchens handle wheat, dairy, soy and shellfish. Please speak to
        restaurant staff about any severe allergies before ordering.
      </p>
    </LegalPageShell>
  );
}
