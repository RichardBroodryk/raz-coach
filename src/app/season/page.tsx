import type { Metadata } from "next";
import SeasonPlanner from "@/components/SeasonPlanner";

export const metadata: Metadata = {
  title: "Rugby season planner",
  description: "Plan a whole rugby season in four phases — foundations, contact, attack and defence, game sense — with every session one tap away.",
};

export default function SeasonPage() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Season planner</h1>
          <p>Tell us when you train. Get a phased plan for the whole block, with every session one tap from ready.</p>
        </div>
      </div>
      <SeasonPlanner />
    </>
  );
}
