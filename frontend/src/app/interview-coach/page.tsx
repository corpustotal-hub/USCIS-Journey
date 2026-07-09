import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function InterviewCoachPage() {
  return (
    <PageTemplate
      title="Interview Coach"
      subtitle="Prepare responses with AI-guided interview simulations."
      highlights={[
        { label: "Mock Sessions", value: "18", hint: "Completed simulation rounds" },
        { label: "Readiness", value: "84%", hint: "Confidence score trend" },
        { label: "Weak Areas", value: "2", hint: "Identity and timeline consistency" },
      ]}
    />
  );
}
