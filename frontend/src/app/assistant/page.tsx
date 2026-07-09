import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function AssistantPage() {
  return (
    <PageTemplate
      title="AI Assistant"
      subtitle="Ask Aboo AI for contextual immigration guidance and next steps."
      highlights={[
        { label: "Conversations", value: "154", hint: "Across all case contexts" },
        { label: "Resolved", value: "91%", hint: "Questions answered successfully" },
        { label: "Avg Reply", value: "2.1s", hint: "Assistant response latency" },
      ]}
    />
  );
}
