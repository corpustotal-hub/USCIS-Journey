import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function PremiumPage() {
  return (
    <PageTemplate
      title="Premium"
      subtitle="Enterprise premium features, private legal access, and advanced automation."
      highlights={[
        { label: "Plan", value: "Premium", hint: "Active annual subscription" },
        { label: "AI Credits", value: "8,500", hint: "Available this billing cycle" },
        { label: "Priority Queue", value: "Enabled", hint: "Fast-track support active" },
      ]}
    />
  );
}
