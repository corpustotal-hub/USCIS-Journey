import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function HelpCenterPage() {
  return (
    <PageTemplate
      title="Help Center"
      subtitle="Support articles, escalation channels, and onboarding guides."
      highlights={[
        { label: "Articles", value: "420", hint: "Knowledge base entries" },
        { label: "Open Tickets", value: "3", hint: "Awaiting updates" },
        { label: "SLA", value: "99.9%", hint: "Support response compliance" },
      ]}
    />
  );
}
