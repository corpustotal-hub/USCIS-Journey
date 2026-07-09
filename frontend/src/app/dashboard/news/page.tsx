import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function NewsPage() {
  return (
    <PageTemplate
      title="News"
      subtitle="Curated USCIS and immigration policy intelligence with applicant-focused impact summaries."
      highlights={[
        { label: "Top Stories", value: "18", hint: "Relevant updates in the last 24 hours" },
        { label: "Policy Alerts", value: "4", hint: "Critical items impacting filings" },
        { label: "Saved Briefs", value: "9", hint: "Bookmarked legal summaries" },
      ]}
    />
  );
}
