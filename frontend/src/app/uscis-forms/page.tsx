import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function UscisFormsPage() {
  return (
    <PageTemplate
      title="USCIS Forms"
      subtitle="Browse current forms and filing requirements by case type."
      highlights={[
        { label: "Indexed Forms", value: "96", hint: "Latest USCIS catalog sync" },
        { label: "Popular", value: "I-485", hint: "Most accessed form this week" },
        { label: "Changed", value: "4", hint: "Recently updated editions" },
      ]}
    />
  );
}
