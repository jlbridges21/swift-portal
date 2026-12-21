export interface ActivityConfig {
  icon: string;
  label: string;
}

export const ACTIVITY_CONFIG: Record<string, ActivityConfig> = {
  proposal_submitted: { icon: "✅", label: "Proposal submitted" },
  lead_created: { icon: "✅", label: "Proposal submitted" },
  account_created: { icon: "👤", label: "Client account created" },
  project_created: { icon: "📁", label: "Project created" },
  shoot_proposed: { icon: "📅", label: "Shoot proposed" },
  shoot_confirmed: { icon: "✅", label: "Shoot confirmed" },
  shoot_rescheduled: { icon: "📍", label: "Shoot rescheduled" },
  shoot_declined: { icon: "✖️", label: "Shoot time declined" },
  shoot_withdrawn: { icon: "↩️", label: "Shoot proposal withdrawn" },
  status_updated: { icon: "🔄", label: "Status updated" },
  shoot_completed: { icon: "🚁", label: "Shoot completed" },
  photos_uploaded: { icon: "📸", label: "Photos uploaded" },
  videos_uploaded: { icon: "🎥", label: "Videos uploaded" },
  tour_added: { icon: "🌐", label: "360° tour added" },
  model_added: { icon: "📦", label: "3D model added" },
  documents_uploaded: { icon: "📄", label: "Documents uploaded" },
  media_uploaded: { icon: "📎", label: "Media uploaded" },
  invoice_sent: { icon: "💳", label: "Invoice sent" },
  payment_requested: { icon: "💳", label: "Payment reminder" },
  payment_received: { icon: "💰", label: "Payment received" },
  payment_completed: { icon: "💰", label: "Payment received" },
  revision_requested: { icon: "✏️", label: "Revision requested" },
  revision_completed: { icon: "🔄", label: "Revision completed" },
  deliverables_approved: { icon: "✅", label: "Deliverables approved" },
  quote_sent: { icon: "💼", label: "Quote sent" },
  quote_approved: { icon: "✅", label: "Proposal approved" },
  quote_changes_requested: { icon: "✏️", label: "Proposal changes requested" },
  asset_reviewed: { icon: "📋", label: "Asset reviewed" },
  sent_for_review: { icon: "👀", label: "Sent for review" },
  email_sent: { icon: "📨", label: "Email sent" },
  email_delivered: { icon: "✅", label: "Email delivered" },
  email_opened: { icon: "👀", label: "Email opened" },
  email_clicked: { icon: "🔗", label: "Email link clicked" },
  email_bounced: { icon: "⚠️", label: "Email bounced" },
  email_complained: { icon: "⚠️", label: "Email marked as spam" },
  preliminary_estimate_created: { icon: "📄", label: "Preliminary estimate created" },
  official_proposal_sent: { icon: "📄", label: "Official proposal sent" },
  workflow_automation: { icon: "⚙️", label: "Workflow automation" },
  client_portal_password_reset: { icon: "🔑", label: "Portal password reset sent" },
  client_portal_temp_password: { icon: "🔑", label: "Temporary portal password set" },
  client_portal_login: { icon: "🔓", label: "Client logged in to the portal" },
  client_portal_viewed: { icon: "👀", label: "Client viewed the project" },
  client_portal_downloaded: { icon: "⬇️", label: "Client downloaded deliverables" },
  quote_deleted: { icon: "🗑️", label: "Proposal deleted" },
};

export function getActivityDisplay(type: string, description: string) {
  const config = ACTIVITY_CONFIG[type];
  return {
    icon: config?.icon ?? "•",
    description: description || config?.label || type.replace(/_/g, " "),
  };
}

/** Client-safe activity labels — never expose raw admin descriptions. */
export function getClientActivityDisplay(type: string, description: string) {
  const config = ACTIVITY_CONFIG[type];
  return {
    icon: config?.icon ?? "•",
    description: config?.label ?? description?.replace(/Status updated to .+/i, "Project updated") ?? "Project updated",
  };
}
