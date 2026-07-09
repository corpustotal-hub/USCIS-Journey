import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function OfficeLocatorPage() {
  return (
    <PageTemplate
      title="Office Locator"
      subtitle="Locate USCIS field offices and service centers with queue signals."
      highlights={[
        { label: "Nearby Offices", value: "5", hint: "Within 50 miles" },
        { label: "Fastest Slot", value: "12 days", hint: "Earliest appointment lead time" },
        { label: "Avg Wait", value: "34 min", hint: "Last 7-day office check-in" },
      ]}
    />
  );
}
