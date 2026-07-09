import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function CasesPage() {
  return (
    <PageTemplate
      title="My Cases"
      subtitle="Track case status, milestones, and legal actions in one place."
      highlights={[
        { label: "Active Cases", value: "3", hint: "I-485, I-130, I-765" },
        { label: "Pending Actions", value: "2", hint: "RFE and document upload" },
        { label: "Approvals", value: "1", hint: "Employment authorization approved" },
      ]}
    />
  );
}
