export const INQUIRY_OPTIONS = [
  { value: "marketing-growth", label: "Marketing & Growth Strategy" },
  { value: "operating-methodology", label: "Executive Operating Methodology" },
  { value: "ido-token", label: "IDO/Token Launch Consultation" },
  { value: "community", label: "Community Building & Engagement" },
  { value: "partnership", label: "Partnership Opportunities" },
  { value: "advisory", label: "Advisory Role" },
  { value: "speaking", label: "Speaking/Content Collaboration" },
  { value: "hiring", label: "Career Opportunity (I'm hiring)" },
  { value: "job-seeking", label: "Job Opportunity (I'm looking for work)" },
  { value: "general", label: "General Inquiry" },
] as const;

const INQUIRY_LABELS = new Map(INQUIRY_OPTIONS.map((option) => [option.value, option.label]));

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function inquiryLabels(values: unknown): string[] {
  if (!Array.isArray(values)) return [];
  return values.flatMap((value) => {
    if (typeof value !== "string") return [];
    const label = INQUIRY_LABELS.get(value as (typeof INQUIRY_OPTIONS)[number]["value"]);
    return label ? [label] : [];
  });
}

export function isValidEmail(email: string): boolean {
  return email.length <= 320 && EMAIL_PATTERN.test(email);
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
