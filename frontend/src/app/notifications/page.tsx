import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function NotificationsPage() {
  return (
    <PageTemplate
      title="Notifications"
      subtitle="Stay ahead of deadlines, case updates, and compliance alerts."
      highlights={[
        { label: "Unread", value: "4", hint: "Action required notifications" },
        { label: "Today", value: "9", hint: "Latest updates and messages" },
        { label: "Critical", value: "1", hint: "RFE due date approaching" },
      ]}
    />
  );
}
