import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function DocumentsPage() {
  return (
    <PageTemplate
      title="Documents"
      subtitle="Organize uploads, version history, and legal evidence files."
      highlights={[
        { label: "Stored Files", value: "148", hint: "Encrypted and audit-tracked" },
        { label: "Needs Review", value: "6", hint: "Pending attorney validation" },
        { label: "Shared", value: "14", hint: "With legal partners" },
      ]}
    />
  );
}
