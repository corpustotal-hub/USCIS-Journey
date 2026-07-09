import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function CountryGuidePage() {
  return (
    <PageTemplate
      title="Country Guide"
      subtitle="Country-specific filing insights, embassy data, and risk indicators."
      highlights={[
        { label: "Active Countries", value: "38", hint: "With tracked policy feeds" },
        { label: "Priority", value: "India", hint: "Highest applicant volume" },
        { label: "Bulletin Alerts", value: "6", hint: "Latest movement this month" },
      ]}
    />
  );
}
