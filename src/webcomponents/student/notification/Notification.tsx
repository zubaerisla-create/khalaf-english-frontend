"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Trophy,
  CheckSquare,
  Flame,
  Settings,
  Bell,
  Star,
  BookOpen,
  Zap,
  AlertCircle,
  Info,
  Users,
  BarChart2,
  CreditCard,
  GraduationCap,
  ClipboardList,
  MessageSquare,
} from "lucide-react";
import { useRole } from "@/provider/RoleProvider";

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = "admin" | "student" | "teacher";

type StudentTab = "All" | "Achievements" | "Tasks" | "Streaks" | "System";
type TeacherTab = "All" | "Classes" | "Assignments" | "Students" | "System";
type AdminTab   = "All" | "Users" | "Reports" | "Billing" | "System";

type TabKey = StudentTab | TeacherTab | AdminTab;
type TimeGroup = "Today" | "Yesterday" | "This Week" | "Earlier";

interface NotificationItem {
  id: number;
  tab: TabKey;
  timeGroup: TimeGroup;
  title: string;
  subtitle: string;
  time: string;
}

// ─── Tab config per role ──────────────────────────────────────────────────────

const STUDENT_TABS: StudentTab[] = ["All", "Achievements", "Tasks", "Streaks", "System"];
const TEACHER_TABS: TeacherTab[] = ["All", "Classes", "Assignments", "Students", "System"];
const ADMIN_TABS:   AdminTab[]   = ["All", "Users", "Reports", "Billing", "System"];

const TABS_BY_ROLE: Record<Role, TabKey[]> = {
  student: STUDENT_TABS,
  teacher: TEACHER_TABS,
  admin:   ADMIN_TABS,
};

// ─── Tab icons ────────────────────────────────────────────────────────────────

const TAB_ICON: Record<TabKey, React.ReactNode> = {
  // shared
  All:    <Bell className="w-4 h-4" />,
  System: <Settings className="w-4 h-4" />,
  // student
  Achievements: <Trophy className="w-4 h-4" />,
  Tasks:        <CheckSquare className="w-4 h-4" />,
  Streaks:      <Flame className="w-4 h-4" />,
  // teacher
  Classes:     <GraduationCap className="w-4 h-4" />,
  Assignments: <ClipboardList className="w-4 h-4" />,
  Students:    <MessageSquare className="w-4 h-4" />,
  // admin
  Users:   <Users className="w-4 h-4" />,
  Reports: <BarChart2 className="w-4 h-4" />,
  Billing: <CreditCard className="w-4 h-4" />,
};

// ─── Notification icon & color per tab ───────────────────────────────────────

const NOTIF_ICON: Record<TabKey, React.ReactNode> = {
  All:          <Info className="w-4 h-4" />,
  // student
  Achievements: <Star className="w-4 h-4" />,
  Tasks:        <BookOpen className="w-4 h-4" />,
  Streaks:      <Zap className="w-4 h-4" />,
  System:       <AlertCircle className="w-4 h-4" />,
  // teacher
  Classes:     <GraduationCap className="w-4 h-4" />,
  Assignments: <ClipboardList className="w-4 h-4" />,
  Students:    <MessageSquare className="w-4 h-4" />,
  // admin
  Users:   <Users className="w-4 h-4" />,
  Reports: <BarChart2 className="w-4 h-4" />,
  Billing: <CreditCard className="w-4 h-4" />,
};

const ICON_BG: Record<TabKey, string> = {
  All:          "bg-muted text-muted-foreground",
  Achievements: "bg-yellow-100 text-yellow-600",
  Tasks:        "bg-blue-100 text-blue-600",
  Streaks:      "bg-orange-100 text-orange-600",
  System:       "bg-gray-100 text-gray-600",
  Classes:      "bg-violet-100 text-violet-600",
  Assignments:  "bg-sky-100 text-sky-600",
  Students:     "bg-teal-100 text-teal-600",
  Users:        "bg-indigo-100 text-indigo-600",
  Reports:      "bg-emerald-100 text-emerald-600",
  Billing:      "bg-amber-100 text-amber-600",
};

// ─── Notification Data ────────────────────────────────────────────────────────

const STUDENT_NOTIFICATIONS: NotificationItem[] = [
  { id: 1,  tab: "Achievements", timeGroup: "Today",      title: "Badge Unlocked: First Victory",   subtitle: "You completed your first quiz. Great start!",            time: "2h ago" },
  { id: 2,  tab: "Tasks",        timeGroup: "Today",      title: "Task Due Soon",                   subtitle: "Punctuation Drill is due in 6 hours.",                   time: "3h ago" },
  { id: 3,  tab: "Streaks",      timeGroup: "Today",      title: "7-Day Streak!",                   subtitle: "You've been learning for 7 days in a row!",             time: "8h ago" },
  { id: 4,  tab: "System",       timeGroup: "Today",      title: "System Maintenance",              subtitle: "Scheduled maintenance tonight at 2am UTC.",              time: "10h ago" },
  { id: 5,  tab: "Achievements", timeGroup: "Yesterday",  title: "New Level Reached!",              subtitle: "You're now a Level 12 Advanced Learner.",               time: "1d ago" },
  { id: 6,  tab: "Tasks",        timeGroup: "Yesterday",  title: "Task Completed",                  subtitle: "Grammar Quiz — Sentence Structures has been graded.",    time: "1d ago" },
  { id: 7,  tab: "Streaks",      timeGroup: "Yesterday",  title: "Streak Reminder",                 subtitle: "Don't forget to study today to keep your streak!",       time: "1d ago" },
  { id: 8,  tab: "System",       timeGroup: "This Week",  title: "Password Changed",                subtitle: "Your account password was updated successfully.",         time: "3d ago" },
  { id: 9,  tab: "Achievements", timeGroup: "This Week",  title: "Bookworm Badge Earned",           subtitle: "You've read 10 full passages. Well done!",              time: "4d ago" },
  { id: 10, tab: "Tasks",        timeGroup: "Earlier",    title: "New Task Assigned",               subtitle: "Vocabulary Builder: Academic Words is now available.",   time: "2 weeks ago" },
];

const TEACHER_NOTIFICATIONS: NotificationItem[] = [
  { id: 1,  tab: "Classes",     timeGroup: "Today",      title: "Class Starting Soon",             subtitle: "Advanced Grammar — Room 4B starts in 30 minutes.",       time: "30m ago" },
  { id: 2,  tab: "Assignments", timeGroup: "Today",      title: "Assignment Submitted",            subtitle: "12 students submitted Essay Draft #2.",                   time: "1h ago" },
  { id: 3,  tab: "Students",    timeGroup: "Today",      title: "Student Question",                subtitle: "Alice Johnson asked about Lesson 5 exercise.",           time: "2h ago" },
  { id: 4,  tab: "System",      timeGroup: "Today",      title: "Platform Update",                 subtitle: "New grading tools are now available in your dashboard.", time: "4h ago" },
  { id: 5,  tab: "Assignments", timeGroup: "Yesterday",  title: "Grading Reminder",                subtitle: "8 assignments from Reading Comprehension are pending.",  time: "1d ago" },
  { id: 6,  tab: "Students",    timeGroup: "Yesterday",  title: "New Student Enrolled",            subtitle: "Bob Martinez joined Advanced Grammar B2.",               time: "1d ago" },
  { id: 7,  tab: "Classes",     timeGroup: "Yesterday",  title: "Class Cancelled",                 subtitle: "Intermediate Writing session was cancelled by admin.",   time: "1d ago" },
  { id: 8,  tab: "System",      timeGroup: "This Week",  title: "Schedule Updated",                subtitle: "Your timetable for next week has been published.",        time: "3d ago" },
  { id: 9,  tab: "Assignments", timeGroup: "This Week",  title: "Assignment Created",              subtitle: "Vocabulary Quiz has been sent to 3 classes.",            time: "4d ago" },
  { id: 10, tab: "Students",    timeGroup: "Earlier",    title: "Progress Report Ready",           subtitle: "Monthly progress report for your classes is ready.",     time: "2 weeks ago" },
];

const ADMIN_NOTIFICATIONS: NotificationItem[] = [
  { id: 1,  tab: "Users",    timeGroup: "Today",      title: "New Teacher Registration",        subtitle: "Carol White has registered and is pending approval.",     time: "1h ago" },
  { id: 2,  tab: "Reports",  timeGroup: "Today",      title: "Weekly Report Available",         subtitle: "Platform activity report for this week is ready.",        time: "2h ago" },
  { id: 3,  tab: "Billing",  timeGroup: "Today",      title: "Payment Failed",                  subtitle: "School account #4821 failed renewal — action needed.",    time: "3h ago" },
  { id: 4,  tab: "System",   timeGroup: "Today",      title: "System Alert",                    subtitle: "Server CPU usage spiked above 85% at 09:42 UTC.",         time: "5h ago" },
  { id: 5,  tab: "Users",    timeGroup: "Yesterday",  title: "Account Suspended",               subtitle: "User account flagged and suspended by security policy.",  time: "1d ago" },
  { id: 6,  tab: "Billing",  timeGroup: "Yesterday",  title: "New Subscription",                subtitle: "Greenwood School upgraded to Enterprise plan.",           time: "1d ago" },
  { id: 7,  tab: "Reports",  timeGroup: "Yesterday",  title: "Audit Log Exported",              subtitle: "Admin David Kim exported the July audit log.",            time: "1d ago" },
  { id: 8,  tab: "System",   timeGroup: "This Week",  title: "Backup Completed",                subtitle: "Full database backup completed successfully.",            time: "3d ago" },
  { id: 9,  tab: "Users",    timeGroup: "This Week",  title: "Bulk Import Finished",            subtitle: "142 student accounts imported from CSV file.",            time: "4d ago" },
  { id: 10, tab: "Billing",  timeGroup: "Earlier",    title: "Invoice Generated",               subtitle: "Invoice #INV-2024-089 sent to Maplewood Academy.",        time: "2 weeks ago" },
];

const NOTIFICATIONS_BY_ROLE: Record<Role, NotificationItem[]> = {
  student: STUDENT_NOTIFICATIONS,
  teacher: TEACHER_NOTIFICATIONS,
  admin:   ADMIN_NOTIFICATIONS,
};

const GROUPS: TimeGroup[] = ["Today", "Yesterday", "This Week", "Earlier"];

// ─── NotifCard ────────────────────────────────────────────────────────────────

const NotifCard = ({
  item,
  activeTab,
}: {
  item: NotificationItem;
  activeTab: TabKey;
}) => {
  const resolvedTab = activeTab === "All" ? item.tab : activeTab;
  const icon = NOTIF_ICON[resolvedTab] ?? NOTIF_ICON["All"];
  const bg   = ICON_BG[resolvedTab]   ?? ICON_BG["All"];

  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${bg}`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground">{item.title}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{item.subtitle}</p>
      </div>
      <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
        {item.time}
      </span>
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export const Notification = () => {
  const { role } = useRole();
  const roleKey = role as 'admin' | 'teacher' | 'student';
  const tabs         = TABS_BY_ROLE[roleKey];
  const notifications = NOTIFICATIONS_BY_ROLE[roleKey];

  const [activeTab, setActiveTab] = useState<TabKey>("All");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });

  // Reset to "All" whenever role changes
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setActiveTab("All"); }, [role]);

  useEffect(() => {
    const el = tabRefs.current[activeTab];
    if (el) setIndicatorStyle({ left: el.offsetLeft, width: el.offsetWidth });
  }, [activeTab, role]);

  const filtered =
    activeTab === "All"
      ? notifications
      : notifications.filter((n) => n.tab === activeTab);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground tracking-tight">
        Notifications
      </h1>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        {/* Tab bar */}
        <div className="relative flex border-b border-border overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              ref={(el) => { tabRefs.current[tab] = el; }}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors relative z-10 whitespace-nowrap
                ${activeTab === tab ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              <span className={activeTab === tab ? "text-primary" : "text-muted-foreground"}>
                {TAB_ICON[tab]}
              </span>
              {tab}
            </button>
          ))}
          {/* Animated underline indicator */}
          <div
            className="absolute bottom-0 h-0.5 bg-primary transition-all duration-300 ease-in-out"
            style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
          />
        </div>

        {/* Notification groups */}
        <div className="p-5 space-y-5">
          {GROUPS.map((group) => {
            const items = filtered.filter((n) => n.timeGroup === group);
            if (items.length === 0) return null;
            return (
              <div key={group}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                  {group}
                </p>
                {items.map((item) => (
                  <NotifCard key={item.id} item={item} activeTab={activeTab} />
                ))}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-8">
              No notifications here yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};