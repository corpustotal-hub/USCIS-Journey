import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function GlobalImmigrationPage() {
  return (
    <PageTemplate
      title="Global Immigration"
      subtitle="Monitor cross-border mobility signals, regional policy shifts, and interview pressure globally."
      highlights={[
        { label: "Regions Tracked", value: "24", hint: "Active policy monitoring coverage" },
        { label: "Risk Alerts", value: "6", hint: "High-priority corridor changes" },
        { label: "Live Feeds", value: "12", hint: "Consular and USCIS-linked signals" },
      ]}
    />
  );
}
