import type { Metadata } from "next";
import DrillBrowser from "@/components/DrillBrowser";
import { DRILLS } from "@/data/drills";

export const metadata: Metadata = {
  title: "Rugby drill library with animated diagrams",
  description: `${DRILLS.length} rugby drills with animated diagrams, coaching points, progressions and safety notes — filter by age group (U6 to senior), focus and contact level.`,
};

export default function DrillsPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Drill library</h1>
          <p>Every drill moves. Filter by age, focus and contact level, then open one for the full coaching notes.</p>
        </div>
      </div>
      <DrillBrowser />
    </>
  );
}
