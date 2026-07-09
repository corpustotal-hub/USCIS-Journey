import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function ProfilePage() {
  return (
    <PageTemplate
      title="Profile"
      subtitle="Manage applicant identity, travel history, household records, and profile readiness."
      highlights={[
        { label: "Completion", value: "91%", hint: "Profile completeness across case workflows" },
        { label: "Verified Fields", value: "42", hint: "Identity and history records validated" },
        { label: "Pending Review", value: "3", hint: "Fields awaiting confirmation" },
      ]}
    />
  );
}
