import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function VisaGuidePage() {
  return (
    <PageTemplate
      title="Visa Guide"
      subtitle="Compare categories, eligibility signals, and processing timelines."
      highlights={[
        { label: "Visa Paths", value: "22", hint: "Family, employment, humanitarian" },
        { label: "Recommended", value: "3", hint: "Based on profile fit" },
        { label: "Avg Processing", value: "8.5 mo", hint: "Current weighted estimate" },
      ]}
    />
  );
}
