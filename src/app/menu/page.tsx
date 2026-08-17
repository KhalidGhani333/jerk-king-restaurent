import type { Metadata } from "next";
import { MenuExplorer } from "@/components/menu/MenuExplorer";

export const metadata: Metadata = {
  title: "Menu - Jerk King",
  description:
    "Signature meals, chicken, oxtail & goat, roti, vegetarian options and more. Select your Jerk King location to see the full menu.",
};

export default function MenuPage() {
  return <MenuExplorer />;
}
