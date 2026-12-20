import type { Metadata } from "next";
import Corridor from "@/components/Corridor";

export const metadata: Metadata = {
  title: "3D Corridor Gallery",
  description: "Concept: walk through Project Labs X's work in a 3D corridor.",
  robots: { index: false },
};

export default function CorridorDemoPage() {
  return <Corridor />;
}
