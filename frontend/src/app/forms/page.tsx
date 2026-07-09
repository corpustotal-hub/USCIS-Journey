import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function FormsPage() {
  return (
    <PageTemplate
      title="Forms"
      subtitle="Manage USCIS forms, completion status, and submission readiness."
      highlights={[
        { label: "In Progress", value: "5", hint: "Drafts requiring updates" },
        { label: "Ready", value: "2", hint: "Prepared for filing" },
        { label: "Submitted", value: "11", hint: "Tracked with receipt numbers" },
      ]}
    />
  );
}
