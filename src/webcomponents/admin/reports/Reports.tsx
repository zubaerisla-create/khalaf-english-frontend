"use client";

import { SectionHeading } from "@/webcomponents/reusable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, FileText } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Report {
  id: number;
  title: string;
  lastDownloaded: string; // yyyy-mm-dd
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const reports: Report[] = [
  {
    id: 1,
    title: "Monthly User Activity Report",
    lastDownloaded: "2025-05-30",
  },
  { id: 2, title: "Teacher Performance Summary", lastDownloaded: "2025-05-28" },
  {
    id: 3,
    title: "Learner Progress & Completion Stats",
    lastDownloaded: "2025-05-25",
  },
  {
    id: 4,
    title: "Task Submission & Approval Log",
    lastDownloaded: "2025-05-20",
  },
  {
    id: 5,
    title: "Platform Engagement Overview",
    lastDownloaded: "2025-05-15",
  },
  {
    id: 6,
    title: "Revenue & Subscription Analytics",
    lastDownloaded: "2025-05-10",
  },
];

// ─── Child: Report Row ────────────────────────────────────────────────────────

const ReportRow = ({ report }: { report: Report }) => (
  <div className="flex items-center justify-between py-4 gap-4">
    {/* Left */}
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-gray-800">
        {report.title}
      </span>
      <div className="flex items-center gap-1.5">
        <Clock size={13} className="text-gray-400" />
        <span className="text-xs text-gray-400">
          Last downloaded: {report.lastDownloaded}
        </span>
      </div>
    </div>

    {/* Right */}
    <div className="flex items-center gap-1.5 shrink-0 text-gray-400">
      <FileText size={18} />
    </div>
  </div>
);

// ─── Main: Report ─────────────────────────────────────────────────────────────

export const Report = () => {
  return (
    <div className="flex flex-col gap-6 py-16">
      <SectionHeading heading="Reports" />

      <Card className="rounded-2xl border border-gray-100 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-gray-800">
            Available Reports
          </CardTitle>
        </CardHeader>

        <Separator />

        <CardContent className="p-0">
          {reports.map((report, idx) => (
            <div key={report.id}>
              <div className="px-6">
                <ReportRow report={report} />
              </div>
              {idx < reports.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
