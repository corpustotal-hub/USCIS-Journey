import React from "react";
import { PortalShell } from "@/components/portal-shell";
import {
  AppIcon,
  BarChartCard,
  DataTable,
  EmptyState,
  FormPanel,
  GlassCard,
  NotificationsCenter,
  ProcessingTimesWidget,
  QuickActionsGrid,
  SectionTitle,
  TimelineRail,
  UpgradeCard,
} from "@/components/enterprise-ui";
import { MotionSection, MotionStagger } from "@/components/motion-primitives";

type ModuleDefinition = {
  chartTitle: string;
  actions: string[];
  timeline: Array<{ stage: string; status: string; date: string }>;
  tableColumns: string[];
  tableRows: string[][];
  formTitle: string;
  formFields: Array<{ label: string; value: string }>;
  insightCards: Array<{ title: string; body: string; tone: "indigo" | "emerald" }>;
};

const routeModules: Record<string, ModuleDefinition> = {
  "My Cases": {
    chartTitle: "Case Status Progression",
    actions: ["Open Case", "Upload Evidence", "Assign Counsel", "Generate Summary", "Escalate", "Export PDF"],
    timeline: [
      { stage: "Petition Filed", status: "Completed", date: "Jun 10, 2026" },
      { stage: "Biometrics Captured", status: "Completed", date: "Jun 25, 2026" },
      { stage: "Interview Packet Review", status: "In Progress", date: "Jul 14, 2026" },
      { stage: "Field Office Interview", status: "Upcoming", date: "Aug 02, 2026" },
    ],
    tableColumns: ["Case", "Receipt Number", "Status", "Last Update"],
    tableRows: [
      ["I-485 Adjustment", "MSC2490412298", "Actively reviewed", "2h ago"],
      ["I-130 Petition", "IOE0916745524", "Interview scheduled", "1d ago"],
      ["I-765 Work Permit", "LIN2423401191", "Approved", "3d ago"],
    ],
    formTitle: "Case Assignment",
    formFields: [
      { label: "Case Owner", value: "Abookabar Yusuf" },
      { label: "Legal Advisor", value: "Langston & Co. Immigration" },
      { label: "Target Review Date", value: "2026-07-22" },
      { label: "Risk Level", value: "Moderate" },
    ],
    insightCards: [
      { title: "Risk Lens", body: "I-130 interview slot confirmed and I-485 remains in active review with no adverse signal.", tone: "indigo" },
      { title: "Counsel Sync", body: "Attorney follow-up is configured for every adjudication update and RFE trigger.", tone: "emerald" },
    ],
  },
  Timeline: {
    chartTitle: "Milestone Velocity",
    actions: ["Add Milestone", "Set Reminder", "Print Timeline", "Share Progress", "Mark Complete", "Sync Calendar"],
    timeline: [
      { stage: "Receipt Notice", status: "Completed", date: "May 30, 2026" },
      { stage: "RFE Received", status: "In Progress", date: "Jul 02, 2026" },
      { stage: "Attorney Final Review", status: "Upcoming", date: "Jul 16, 2026" },
      { stage: "RFE Submission", status: "Upcoming", date: "Jul 20, 2026" },
    ],
    tableColumns: ["Milestone", "Owner", "Due Date", "State"],
    tableRows: [
      ["RFE Draft Response", "Applicant", "Jul 14", "In Progress"],
      ["Attorney Review", "Legal Team", "Jul 16", "Pending"],
      ["USCIS Upload", "Applicant", "Jul 20", "Planned"],
    ],
    formTitle: "Milestone Editor",
    formFields: [
      { label: "Milestone Name", value: "Interview Preparation" },
      { label: "Due Date", value: "2026-07-28" },
      { label: "Assigned To", value: "Abookabar Yusuf" },
      { label: "Notes", value: "Collect originals and translations" },
    ],
    insightCards: [
      { title: "Deadline Pulse", body: "Critical milestones are grouped into a 14-day planning horizon with auto reminders.", tone: "indigo" },
      { title: "Readiness", body: "Interview prep cadence increased based on projected field office date movement.", tone: "emerald" },
    ],
  },
  Documents: {
    chartTitle: "Document Readiness",
    actions: ["Upload", "Scan", "Categorize", "Request Signature", "Share", "Archive"],
    timeline: [
      { stage: "Upload Queue", status: "Completed", date: "Today" },
      { stage: "OCR Validation", status: "In Progress", date: "Today" },
      { stage: "Attorney Approval", status: "Upcoming", date: "Tomorrow" },
      { stage: "Filing Packet Lock", status: "Upcoming", date: "Jul 12" },
    ],
    tableColumns: ["Document", "Category", "Validation", "Updated"],
    tableRows: [
      ["Passport_2026.pdf", "Identity", "Verified", "5m ago"],
      ["BirthCertificate_US.pdf", "Civil", "Pending", "1h ago"],
      ["TaxTranscripts_2025.pdf", "Financial", "Verified", "1d ago"],
    ],
    formTitle: "Document Metadata",
    formFields: [
      { label: "Document Label", value: "Birth Certificate" },
      { label: "Category", value: "Civil Record" },
      { label: "Expiry", value: "N/A" },
      { label: "Sensitivity", value: "High" },
    ],
    insightCards: [
      { title: "Integrity", body: "OCR confidence remains above 98% for all identity and civil documents.", tone: "indigo" },
      { title: "Filing Safety", body: "Version lock is enabled before legal submission to prevent stale packet uploads.", tone: "emerald" },
    ],
  },
  Forms: {
    chartTitle: "Form Completion Trend",
    actions: ["Start Form", "Auto-Fill", "Validate", "Generate PDF", "Submit", "Track"],
    timeline: [
      { stage: "Field Mapping", status: "Completed", date: "Today" },
      { stage: "Validation", status: "In Progress", date: "Today" },
      { stage: "Attorney Co-sign", status: "Upcoming", date: "Jul 11" },
      { stage: "Submission", status: "Upcoming", date: "This Week" },
    ],
    tableColumns: ["Form", "Edition", "Completion", "Errors"],
    tableRows: [
      ["I-485", "03/10/26", "84%", "0"],
      ["I-130", "02/01/26", "65%", "2"],
      ["I-765", "01/20/26", "100%", "0"],
    ],
    formTitle: "Form Configuration",
    formFields: [
      { label: "Default Language", value: "English" },
      { label: "Auto Save", value: "Enabled" },
      { label: "Validation Level", value: "Strict" },
      { label: "Primary Form", value: "I-485" },
    ],
    insightCards: [
      { title: "Validation", body: "Real-time field checks catch missing evidence references before submission.", tone: "indigo" },
      { title: "Submission Quality", body: "Attorney review queue is prioritized for high-risk sections and signatures.", tone: "emerald" },
    ],
  },
  Notifications: {
    chartTitle: "Alert Volume Trend",
    actions: ["Mark All Read", "Create Rule", "Escalate", "Open Case", "Mute Channel", "Export Log"],
    timeline: [
      { stage: "RFE Alert Triggered", status: "Completed", date: "Today 08:20" },
      { stage: "Owner Assignment", status: "Completed", date: "Today 08:25" },
      { stage: "Response Draft", status: "In Progress", date: "Today 12:40" },
      { stage: "Submission Confirmation", status: "Upcoming", date: "Jul 10" },
    ],
    tableColumns: ["Alert", "Channel", "Priority", "Received"],
    tableRows: [
      ["RFE response due in 72h", "In-app + Email", "Critical", "12m ago"],
      ["Biometrics appointment posted", "In-app", "High", "1h ago"],
      ["Visa bulletin update", "In-app", "Normal", "5h ago"],
    ],
    formTitle: "Notification Rules",
    formFields: [
      { label: "Critical Alerts", value: "Instant" },
      { label: "Weekly Digest", value: "Monday 9:00" },
      { label: "SMS Escalation", value: "Enabled" },
      { label: "Primary Contact", value: "applicant@uscis-journey.com" },
    ],
    insightCards: [
      { title: "Escalations", body: "Urgent notices route to SMS + in-app channels within 30 seconds.", tone: "indigo" },
      { title: "Signal Filtering", body: "Low-impact updates are bundled into digest mode to reduce alert fatigue.", tone: "emerald" },
    ],
  },
  Roadmap: {
    chartTitle: "Roadmap Completion",
    actions: ["Add Goal", "Attach Evidence", "Estimate Time", "Delegate", "Generate Plan", "Sync Milestones"],
    timeline: [
      { stage: "Evidence Consolidation", status: "Completed", date: "Jun 18" },
      { stage: "Interview Training", status: "In Progress", date: "Jul 06" },
      { stage: "Medical Exam", status: "Upcoming", date: "Jul 15" },
      { stage: "Final Decision Window", status: "Upcoming", date: "Q4 2026" },
    ],
    tableColumns: ["Track", "Current Step", "Owner", "Target Date"],
    tableRows: [
      ["Adjustment of Status", "Interview Prep", "Applicant", "Aug 02"],
      ["Employment Authorization", "Card Delivery", "USCIS", "Jul 19"],
      ["Travel Document", "Attorney Review", "Counsel", "Jul 23"],
    ],
    formTitle: "Roadmap Preferences",
    formFields: [
      { label: "Primary Goal", value: "Green Card Approval" },
      { label: "Planning Horizon", value: "120 days" },
      { label: "Advisor Visibility", value: "Shared" },
      { label: "Risk Appetite", value: "Conservative" },
    ],
    insightCards: [
      { title: "Progress Control", body: "Pathway completion is constrained by interview readiness and medical scheduling.", tone: "indigo" },
      { title: "Trajectory", body: "Current timeline supports a Q4 adjudication window with on-time packet delivery.", tone: "emerald" },
    ],
  },
  "Visa Guide": {
    chartTitle: "Visa Category Demand",
    actions: ["Compare Categories", "Check Eligibility", "Save Path", "Book Review", "Export Matrix", "Set Watch"],
    timeline: [
      { stage: "Profile Fit Analysis", status: "Completed", date: "Today" },
      { stage: "Attorney Category Review", status: "In Progress", date: "This Week" },
      { stage: "Category Selection", status: "Upcoming", date: "Jul 18" },
      { stage: "Document Collection", status: "Upcoming", date: "Jul 24" },
    ],
    tableColumns: ["Category", "Eligibility Fit", "Processing", "Recommendation"],
    tableRows: [
      ["F2A", "High", "9-13 months", "Primary"],
      ["EB-2", "Medium", "11-16 months", "Alternate"],
      ["H-1B COS", "Low", "4-8 months", "Conditional"],
    ],
    formTitle: "Eligibility Inputs",
    formFields: [
      { label: "Current Status", value: "F-1" },
      { label: "Sponsorship", value: "Family Based" },
      { label: "Priority Date", value: "2025-03-12" },
      { label: "Country of Chargeability", value: "India" },
    ],
    insightCards: [
      { title: "Category Fit", body: "F2A remains primary due to strongest profile alignment and predictable processing.", tone: "indigo" },
      { title: "Policy Watch", body: "Bulletin movement monitoring is active for India chargeability volatility.", tone: "emerald" },
    ],
  },
  "Country Guide": {
    chartTitle: "Country Policy Volatility",
    actions: ["Track Country", "Set Bulletin Alert", "Compare Offices", "Download Brief", "Share Advisor", "Open Intelligence"],
    timeline: [
      { stage: "Bulletin Snapshot", status: "Completed", date: "Jul Bulletin" },
      { stage: "Embassy Signal Refresh", status: "Completed", date: "Today" },
      { stage: "Risk Review", status: "In Progress", date: "This Week" },
      { stage: "Advisory Update", status: "Upcoming", date: "Next Monday" },
    ],
    tableColumns: ["Country", "Demand", "Avg Delay", "Risk"],
    tableRows: [
      ["India", "Very High", "+2.1 months", "Moderate"],
      ["Pakistan", "High", "+1.3 months", "Moderate"],
      ["Philippines", "Medium", "+0.8 months", "Low"],
    ],
    formTitle: "Country Watchlist",
    formFields: [
      { label: "Primary Country", value: "India" },
      { label: "Secondary Country", value: "Pakistan" },
      { label: "Alert Threshold", value: "0.5 month movement" },
      { label: "Digest Frequency", value: "Weekly" },
    ],
    insightCards: [
      { title: "Embassy Signals", body: "Consular throughput remains stable with moderate queue pressure in priority regions.", tone: "indigo" },
      { title: "Risk Index", body: "Country risk scoring combines bulletin movement, denial trend, and interview backlog.", tone: "emerald" },
    ],
  },
  "Global Immigration": {
    chartTitle: "Global Mobility Pressure",
    actions: ["Track Region", "Save Alert", "Open Advisory", "Compare Corridors", "Share Brief", "Export Digest"],
    timeline: [
      { stage: "Global Policy Sweep", status: "Completed", date: "Today 05:00" },
      { stage: "Regional Risk Update", status: "In Progress", date: "Live" },
      { stage: "Visa Bulletin Correlation", status: "In Progress", date: "Live" },
      { stage: "Counsel Advisory Release", status: "Upcoming", date: "Next Briefing" },
    ],
    tableColumns: ["Region", "Signal", "Pressure", "Updated"],
    tableRows: [
      ["North America", "Policy Stable", "Low", "8m ago"],
      ["South Asia", "Backlog Expansion", "High", "11m ago"],
      ["Middle East", "Interview Delay", "Moderate", "19m ago"],
    ],
    formTitle: "Global Watch Preferences",
    formFields: [
      { label: "Primary Region", value: "South Asia" },
      { label: "Alert Threshold", value: "Moderate+" },
      { label: "Delivery Mode", value: "Daily digest" },
      { label: "Advisor Sync", value: "Enabled" },
    ],
    insightCards: [
      { title: "Mobility Watch", body: "Regional intake and interview delays are monitored against applicant case pathways in near real time.", tone: "indigo" },
      { title: "Decision Support", body: "Global advisories are prioritized by backlog movement, office throughput, and geopolitical processing volatility.", tone: "emerald" },
    ],
  },
  News: {
    chartTitle: "Immigration News Velocity",
    actions: ["Save Story", "Read Analysis", "Create Alert", "Share Summary", "Open Policy", "Bookmark Topic"],
    timeline: [
      { stage: "USCIS Policy Bulletin", status: "Completed", date: "Today 07:15" },
      { stage: "Editorial Summary", status: "Completed", date: "Today 07:40" },
      { stage: "Applicant Impact Mapping", status: "In Progress", date: "Today" },
      { stage: "Counsel Briefing", status: "Upcoming", date: "This Afternoon" },
    ],
    tableColumns: ["Headline", "Category", "Impact", "Published"],
    tableRows: [
      ["USCIS updates interview prep guidance", "Policy", "High", "2h ago"],
      ["Field office throughput rises in Northeast", "Operations", "Moderate", "4h ago"],
      ["New filing reminders for work authorization renewals", "Forms", "High", "Today"],
    ],
    formTitle: "News Feed Preferences",
    formFields: [
      { label: "Topics", value: "Policy, Timelines, Interviews" },
      { label: "Frequency", value: "Real-time" },
      { label: "Impact Filter", value: "High only" },
      { label: "Saved Publication", value: "USCIS Daily Brief" },
    ],
    insightCards: [
      { title: "Policy Radar", body: "Critical USCIS and consular policy changes are summarized into applicant-friendly actions and deadlines.", tone: "indigo" },
      { title: "Case Relevance", body: "News ranking is weighted by direct effect on interview readiness, forms, and filing timetables.", tone: "emerald" },
    ],
  },
  "Law Firm Network": {
    chartTitle: "Firm Match Score Distribution",
    actions: ["Find Attorney", "Request Consult", "Shortlist", "Compare Fees", "Share Case File", "Schedule Call"],
    timeline: [
      { stage: "Requirements Intake", status: "Completed", date: "Today" },
      { stage: "Top 5 Firm Match", status: "Completed", date: "Today" },
      { stage: "Consult Scheduling", status: "In Progress", date: "Tomorrow" },
      { stage: "Engagement Decision", status: "Upcoming", date: "Jul 17" },
    ],
    tableColumns: ["Firm", "Specialty", "Avg Approval", "Availability"],
    tableRows: [
      ["Langston & Co.", "Family AOS", "92%", "2 slots this week"],
      ["Noble Immigration", "Employment + RFE", "89%", "Tomorrow"],
      ["Harbor Visa Law", "Interview Defense", "91%", "Fri afternoon"],
    ],
    formTitle: "Consult Preferences",
    formFields: [
      { label: "Budget Range", value: "$3,500 - $6,000" },
      { label: "Preferred Language", value: "English + Urdu" },
      { label: "Meeting Type", value: "Virtual" },
      { label: "Urgency", value: "High" },
    ],
    insightCards: [
      { title: "Match Accuracy", body: "Firm recommendations combine approval rates, specialty fit, and response speed.", tone: "indigo" },
      { title: "Availability", body: "Fastest consult window is under 24 hours for shortlisted partners.", tone: "emerald" },
    ],
  },
  "Interview Coach": {
    chartTitle: "Interview Confidence Trend",
    actions: ["Start Mock", "Review Transcript", "Practice Follow-up", "Generate Notes", "Share Coach", "Replay Session"],
    timeline: [
      { stage: "Question Bank Sync", status: "Completed", date: "Today" },
      { stage: "Mock Interview #6", status: "Completed", date: "Today" },
      { stage: "Weakness Coaching", status: "In Progress", date: "This Week" },
      { stage: "Final Dry Run", status: "Upcoming", date: "Jul 25" },
    ],
    tableColumns: ["Module", "Score", "Trend", "Last Session"],
    tableRows: [
      ["Identity Consistency", "88%", "+4%", "Yesterday"],
      ["Timeline Recall", "76%", "+7%", "Today"],
      ["Supporting Evidence", "91%", "+2%", "Today"],
    ],
    formTitle: "Coach Session Settings",
    formFields: [
      { label: "Session Length", value: "25 minutes" },
      { label: "Difficulty", value: "Advanced" },
      { label: "Accent Mode", value: "US Officer" },
      { label: "Transcript Export", value: "Enabled" },
    ],
    insightCards: [
      { title: "Confidence Uplift", body: "Timeline consistency score has improved through repeated scenario practice.", tone: "indigo" },
      { title: "Targeted Coaching", body: "Weak areas now focus on identity evidence articulation and chronology clarity.", tone: "emerald" },
    ],
  },
  "AI Assistant": {
    chartTitle: "Assistant Resolution Trend",
    actions: ["Ask Question", "Summarize Case", "Explain Policy", "Create Checklist", "Draft Response", "Open Thread"],
    timeline: [
      { stage: "Context Ingestion", status: "Completed", date: "Live" },
      { stage: "Risk Classification", status: "Completed", date: "Live" },
      { stage: "Recommended Actions", status: "In Progress", date: "Live" },
      { stage: "Attorney Escalation", status: "Upcoming", date: "On-demand" },
    ],
    tableColumns: ["Topic", "Resolved", "Confidence", "Updated"],
    tableRows: [
      ["RFE drafting", "Yes", "96%", "10m ago"],
      ["Interview prep", "Yes", "94%", "35m ago"],
      ["Travel document timing", "Pending", "89%", "1h ago"],
    ],
    formTitle: "Assistant Preferences",
    formFields: [
      { label: "Tone", value: "Concise + Professional" },
      { label: "Citation Mode", value: "Always include sources" },
      { label: "Escalation Trigger", value: "Confidence below 85%" },
      { label: "Default Context", value: "Family AOS Case" },
    ],
    insightCards: [
      { title: "Assistant Quality", body: "Case-context inference remains above confidence threshold for most responses.", tone: "indigo" },
      { title: "Guardrails", body: "Low-confidence outputs auto-route to escalation workflows before user action.", tone: "emerald" },
    ],
  },
  Settings: {
    chartTitle: "Preference Stability",
    actions: ["Update Profile", "Manage Sessions", "Rotate Password", "Download Data", "Privacy Controls", "Connected Apps"],
    timeline: [
      { stage: "Security Scan", status: "Completed", date: "Today" },
      { stage: "Session Review", status: "Completed", date: "Today" },
      { stage: "Policy Acknowledgement", status: "In Progress", date: "This Week" },
      { stage: "Backup Export", status: "Upcoming", date: "Jul 21" },
    ],
    tableColumns: ["Setting", "Value", "Scope", "Last Changed"],
    tableRows: [
      ["Two Factor Auth", "Enabled", "Account", "2d ago"],
      ["Theme", "Auto", "Workspace", "5d ago"],
      ["Notification Escalation", "Critical only", "Alerts", "1w ago"],
    ],
    formTitle: "Account Preferences",
    formFields: [
      { label: "Display Name", value: "Abookabar Yusuf" },
      { label: "Primary Email", value: "applicant@uscis-journey.com" },
      { label: "Timezone", value: "America/New_York" },
      { label: "Language", value: "English" },
    ],
    insightCards: [
      { title: "Security Posture", body: "Session controls, MFA, and alert routing are aligned with enterprise defaults.", tone: "indigo" },
      { title: "Privacy", body: "Data retention and export controls are configured for audit-friendly compliance.", tone: "emerald" },
    ],
  },
  Profile: {
    chartTitle: "Profile Completeness",
    actions: ["Update Identity", "Edit Household", "Review History", "Upload Record", "Share Counsel", "Download Profile"],
    timeline: [
      { stage: "Identity Verification", status: "Completed", date: "Today" },
      { stage: "Travel History Sync", status: "Completed", date: "Today" },
      { stage: "Household Review", status: "In Progress", date: "This Week" },
      { stage: "Attorney Approval", status: "Upcoming", date: "Jul 18" },
    ],
    tableColumns: ["Profile Area", "State", "Owner", "Updated"],
    tableRows: [
      ["Identity Details", "Current", "Applicant", "1h ago"],
      ["Address History", "Pending", "Applicant", "Today"],
      ["Travel Records", "Current", "System Sync", "18m ago"],
    ],
    formTitle: "Profile Snapshot",
    formFields: [
      { label: "Display Name", value: "Abookabar Yusuf" },
      { label: "Current Status", value: "F-1 Student" },
      { label: "Primary Goal", value: "Adjustment of Status" },
      { label: "Country of Birth", value: "Pakistan" },
    ],
    insightCards: [
      { title: "Identity Integrity", body: "Profile consistency is maintained across forms, documents, and interview preparation modules.", tone: "indigo" },
      { title: "Readiness", body: "High-quality applicant profile data improves recommendation accuracy for documents, timelines, and Aboo AI.", tone: "emerald" },
    ],
  },
  "USCIS Forms": {
    chartTitle: "Form Catalog Utilization",
    actions: ["Search Form", "Open Instructions", "Check Edition", "Bookmark", "Add to Workspace", "Export Checklist"],
    timeline: [
      { stage: "Catalog Sync", status: "Completed", date: "Today 06:00" },
      { stage: "Edition Validation", status: "Completed", date: "Today 06:10" },
      { stage: "Deprecated Form Audit", status: "In Progress", date: "Daily" },
      { stage: "User Notification", status: "Upcoming", date: "Next Sync" },
    ],
    tableColumns: ["Form", "Edition Date", "Use Case", "Status"],
    tableRows: [
      ["I-485", "03/10/2026", "Adjustment of Status", "Current"],
      ["I-130", "02/01/2026", "Family Petition", "Current"],
      ["I-765", "01/20/2026", "Work Authorization", "Current"],
    ],
    formTitle: "Catalog Filters",
    formFields: [
      { label: "Primary Category", value: "Family-based" },
      { label: "Show Archived", value: "No" },
      { label: "Edition Alerts", value: "Enabled" },
      { label: "Saved Form", value: "I-485" },
    ],
    insightCards: [
      { title: "Catalog Freshness", body: "Edition deltas are validated during daily USCIS synchronization routines.", tone: "indigo" },
      { title: "Form Hygiene", body: "Deprecated forms are auto-flagged before packet assembly and filing.", tone: "emerald" },
    ],
  },
  "Office Locator": {
    chartTitle: "Office Capacity Trend",
    actions: ["Find Office", "Get Directions", "Check Queue", "Book Slot", "Download Map", "Share Office"],
    timeline: [
      { stage: "Location Match", status: "Completed", date: "Today" },
      { stage: "Queue Check", status: "Completed", date: "Last 30 min" },
      { stage: "Appointment Suggestion", status: "In Progress", date: "Live" },
      { stage: "Visit Reminder", status: "Upcoming", date: "Jul 19" },
    ],
    tableColumns: ["Office", "Distance", "Wait Time", "Earliest Slot"],
    tableRows: [
      ["Queens Field Office", "12 mi", "29 min", "Jul 19"],
      ["Brooklyn ASC", "18 mi", "34 min", "Jul 21"],
      ["Newark Field Office", "23 mi", "41 min", "Jul 22"],
    ],
    formTitle: "Office Preferences",
    formFields: [
      { label: "Search Radius", value: "50 miles" },
      { label: "Transport Mode", value: "Car" },
      { label: "Preferred Days", value: "Mon-Wed" },
      { label: "Reminder Lead", value: "48h" },
    ],
    insightCards: [
      { title: "Office Load", body: "Queue predictions combine historical check-in data with current appointment inventory.", tone: "indigo" },
      { title: "Visit Planning", body: "Travel-time aware reminders are generated for each upcoming appointment.", tone: "emerald" },
    ],
  },
  Premium: {
    chartTitle: "Premium Usage Trend",
    actions: ["Upgrade Seats", "Review Entitlements", "Request Concierge", "Open SLA Report", "Manage Billing", "Invite Team"],
    timeline: [
      { stage: "Plan Activation", status: "Completed", date: "Jan 15" },
      { stage: "Feature Enablement", status: "Completed", date: "Jan 16" },
      { stage: "Quarterly Review", status: "In Progress", date: "This Month" },
      { stage: "Renewal Prep", status: "Upcoming", date: "Nov 30" },
    ],
    tableColumns: ["Feature", "Entitlement", "Consumed", "Renews"],
    tableRows: [
      ["AI Credits", "10,000/mo", "1,500", "Monthly"],
      ["Priority Support", "Unlimited", "14 tickets", "Annual"],
      ["Automation Playbooks", "25", "9 active", "Annual"],
    ],
    formTitle: "Premium Controls",
    formFields: [
      { label: "Plan Tier", value: "Premium Annual" },
      { label: "Billing Contact", value: "finance@uscis-journey.com" },
      { label: "SLA Tier", value: "Priority 4h" },
      { label: "Auto Renewal", value: "Enabled" },
    ],
    insightCards: [
      { title: "Entitlements", body: "Automation playbooks and concierge support are active for the current subscription.", tone: "indigo" },
      { title: "Consumption", body: "Credit usage and SLA performance remain within monthly operating thresholds.", tone: "emerald" },
    ],
  },
  "Help Center": {
    chartTitle: "Support Resolution Time",
    actions: ["Search Articles", "Open Ticket", "Escalate Issue", "Live Chat", "View SLA", "Download Guide"],
    timeline: [
      { stage: "Issue Intake", status: "Completed", date: "Today" },
      { stage: "Knowledge Match", status: "Completed", date: "Today" },
      { stage: "Agent Follow-up", status: "In Progress", date: "Today" },
      { stage: "Resolution Confirmation", status: "Upcoming", date: "Within SLA" },
    ],
    tableColumns: ["Ticket", "Category", "Priority", "Status"],
    tableRows: [
      ["#5841", "Document Upload", "High", "Assigned"],
      ["#5838", "Notification Rules", "Medium", "In Review"],
      ["#5829", "Account Recovery", "Low", "Resolved"],
    ],
    formTitle: "Support Preferences",
    formFields: [
      { label: "Preferred Channel", value: "In-app Chat" },
      { label: "Escalation Contact", value: "applicant@uscis-journey.com" },
      { label: "Response Window", value: "Business Hours" },
      { label: "Issue Language", value: "English" },
    ],
    insightCards: [
      { title: "Support Quality", body: "Article matching resolves common issues before escalation is required.", tone: "indigo" },
      { title: "SLA Confidence", body: "Escalation pathways preserve response guarantees for high-priority requests.", tone: "emerald" },
    ],
  },
};

const fallbackModule: ModuleDefinition = {
  chartTitle: "Immigration Operations Health",
  actions: ["Create Task", "Review Status", "Assign Owner", "Export Summary", "Share Update", "Archive Completed"],
  timeline: [
    { stage: "Discovery", status: "Completed", date: "Today" },
    { stage: "Execution", status: "In Progress", date: "This Week" },
    { stage: "Validation", status: "Upcoming", date: "Pending" },
    { stage: "Outcome", status: "Upcoming", date: "Pending" },
  ],
  tableColumns: ["Record", "Status", "Owner", "Updated"],
  tableRows: [
    ["AOS Packet Audit", "In Progress", "Applicant", "2h ago"],
    ["Attorney Follow-up", "Queued", "Legal Team", "1d ago"],
    ["Policy Checkpoint", "Completed", "Compliance", "3d ago"],
  ],
  formTitle: "Workspace Configuration",
  formFields: [
    { label: "Primary Owner", value: "Abookabar Yusuf" },
    { label: "Priority", value: "Normal" },
    { label: "Cadence", value: "Weekly" },
    { label: "Visibility", value: "Private" },
  ],
  insightCards: [
    { title: "Operations", body: "Workflow modules are configured with safe defaults and guided progression.", tone: "indigo" },
    { title: "Compliance", body: "Audit-friendly actions and event trails are preserved across workspace updates.", tone: "emerald" },
  ],
};

export function PageTemplate({
  title,
  subtitle,
  highlights,
}: {
  title: string;
  subtitle: string;
  highlights: Array<{ label: string; value: string; hint: string }>;
}) {
  const module = routeModules[title] ?? fallbackModule;

  return (
    <PortalShell title={title} subtitle={subtitle}>
      <MotionStagger className="grid gap-4 lg:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.label}
            className="glass-card rounded-3xl border border-white/40 p-5 transition duration-300 hover:-translate-y-0.5 dark:border-white/10"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{item.label}</p>
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900" aria-hidden>
                <AppIcon name="chart" className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">{item.value}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.hint}</p>
          </article>
        ))}
      </MotionStagger>

      <MotionSection className="mt-5 grid gap-5 xl:grid-cols-[1.8fr_1.2fr]">
        <GlassCard className="border border-white/40 dark:border-white/10">
          <SectionTitle title={`${title} Operations`} subtitle="Case-aligned production workflows optimized for mobile and desktop." />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {module.insightCards.map((card) => (
              <div key={card.title} className={`rounded-2xl p-4 ${card.tone === "indigo" ? "border border-indigo-200 bg-indigo-50/80 dark:border-indigo-500/30 dark:bg-indigo-500/10" : "border border-emerald-200 bg-emerald-50/80 dark:border-emerald-500/30 dark:bg-emerald-500/10"}`}>
                <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${card.tone === "indigo" ? "text-indigo-600 dark:text-indigo-300" : "text-emerald-600 dark:text-emerald-300"}`}>{card.title}</p>
                <p className={`mt-1 text-sm ${card.tone === "indigo" ? "text-indigo-700 dark:text-indigo-200" : "text-emerald-700 dark:text-emerald-200"}`}>{card.body}</p>
              </div>
            ))}
          </div>
          <TimelineRail
            items={module.timeline}
          />
        </GlassCard>

        <GlassCard className="border border-white/40 dark:border-white/10">
          <SectionTitle title="Quick Actions" subtitle="Fast task orchestration" />
          <div className="mt-3">
            <QuickActionsGrid actions={module.actions} />
          </div>
        </GlassCard>
      </MotionSection>

      <MotionSection className="mt-5 grid gap-5 xl:grid-cols-3">
        <BarChartCard title={module.chartTitle} values={[28, 39, 46, 58, 65, 73]} palette="from-indigo-600 to-blue-300" />
        <ProcessingTimesWidget rows={[{ form: "I-485", time: "8.5 - 14 months" }, { form: "I-130", time: "10 - 14 months" }, { form: "I-765", time: "2.5 - 4.5 months" }]} />
        <UpgradeCard title="Enable Advanced Automation" />
      </MotionSection>

      <MotionSection className="mt-5 grid gap-5 lg:grid-cols-3">
        <GlassCard className="border border-white/40 dark:border-white/10 lg:col-span-2">
          <SectionTitle title={`${title} Table`} subtitle="Operational records" />
          <div className="mt-3">
            <DataTable columns={module.tableColumns} rows={module.tableRows} />
          </div>
        </GlassCard>
        <FormPanel title={module.formTitle} fields={module.formFields} />
      </MotionSection>

      <MotionSection className="mt-5 grid gap-5 lg:grid-cols-2">
        <NotificationsCenter alerts={[{ title: "Interview slot release detected" }, { title: "Case file missing one supporting document", tone: "high" }]} />
        <EmptyState title="No unresolved blockers" detail="When blockers occur, this panel will provide corrective actions and ownership details." />
      </MotionSection>
    </PortalShell>
  );
}
