import React from "react";
import { PageTemplate } from "@/components/page-template";

export default function SettingsPage() {
  return (
    <PageTemplate
      title="Settings"
      subtitle="Control profile, preferences, privacy, and notification behavior."
      highlights={[
        { label: "Security", value: "Strong", hint: "2FA and session protections active" },
        { label: "Notifications", value: "12", hint: "Configured alert channels" },
        { label: "Connected Apps", value: "3", hint: "Calendar, Drive, Email" },
      ]}
    />
  );
}
