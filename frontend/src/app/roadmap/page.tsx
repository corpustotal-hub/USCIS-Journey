import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function RoadmapPage() {
  return (
    <PageTemplate
      title="Roadmap"
      subtitle="Visual progression from petition to final USCIS decision."
      highlights={[
        { label: "Progress", value: "72%", hint: "Green card pathway completion" },
        { label: "Milestones", value: "16", hint: "Across all tracked forms" },
        { label: "Next Step", value: "Interview", hint: "Preparation in progress" },
      ]}
    />
  );
}
