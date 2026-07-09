import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function TimelinePage() {
  return (
    <PageTemplate
      title="Timeline"
      subtitle="View every milestone and upcoming decision point."
      highlights={[
        { label: "Completed", value: "12", hint: "Filed petitions and responses" },
        { label: "Upcoming", value: "4", hint: "Biometrics and interview windows" },
        { label: "Due Soon", value: "1", hint: "RFE response in 3 days" },
      ]}
    />
  );
}
