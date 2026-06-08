import { cn } from "@/lib/utils";

const variants: Record<string, string> = {
  "New Lead": "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-200",
  Verified: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200",
  "Active Search": "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
  Shortlisted: "bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-950 dark:text-fuchsia-200",
  "Match Sent": "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-200",
  "Meeting Scheduled": "bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-200",
  Engaged: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-200"
};

export function Badge({ label, className }: { label: string; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium", variants[label] ?? "bg-muted text-muted-foreground", className)}>{label}</span>;
}
