import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function LawFirmNetworkPage() {
  return (
    <PageTemplate
      title="Law Firm Network"
      subtitle="Connect with verified immigration legal professionals."
      highlights={[
        { label: "Partner Firms", value: "240", hint: "Across 30+ states" },
        { label: "Top Rated", value: "89", hint: "4.8+ client rating" },
        { label: "Open Slots", value: "61", hint: "Available this week" },
      ]}
    />
  );
}
