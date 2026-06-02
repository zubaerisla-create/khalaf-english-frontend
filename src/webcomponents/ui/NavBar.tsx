"use client";
import {
  Bell,
  Flame,
  ChevronDown,
  User,
  LogOut,
  Trophy,
  CheckSquare,
  Zap,
  Users,
  BarChart2,
  CreditCard,
  AlertCircle,
  GraduationCap,
  ClipboardList,
  MessageSquare,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useRole } from "@/provider/RoleProvider";
import { useRouter } from "next/navigation";
import { useGetMyProfileQuery, useSignOutMutation } from "@/api/auth";

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = "admin" | "student" | "teacher";

type StudentNotifType = "achievement" | "task" | "streak" | "system";
type TeacherNotifType = "class" | "assignment" | "student" | "system";
type AdminNotifType = "user" | "report" | "billing" | "system";
type NotifType = StudentNotifType | TeacherNotifType | AdminNotifType;

interface NotifItem {
  id: number;
  type: NotifType;
  title: string;
  subtitle: string;
  time: string;
  read: boolean;
}

// ─── Icon & bg maps ───────────────────────────────────────────────────────────

const ICON: Record<NotifType, React.ReactNode> = {
  // student
  achievement: <Trophy className="w-4 h-4 text-yellow-500" />,
  task: <CheckSquare className="w-4 h-4 text-blue-500" />,
  streak: <Zap className="w-4 h-4 text-orange-500" />,
  // teacher
  class: <GraduationCap className="w-4 h-4 text-violet-500" />,
  assignment: <ClipboardList className="w-4 h-4 text-sky-500" />,
  student: <MessageSquare className="w-4 h-4 text-teal-500" />,
  // admin
  user: <Users className="w-4 h-4 text-indigo-500" />,
  report: <BarChart2 className="w-4 h-4 text-emerald-500" />,
  billing: <CreditCard className="w-4 h-4 text-amber-500" />,
  // shared
  system: <AlertCircle className="w-4 h-4 text-slate-400" />,
};

const ICON_BG: Record<NotifType, string> = {
  achievement: "bg-yellow-50",
  task: "bg-blue-50",
  streak: "bg-orange-50",
  class: "bg-violet-50",
  assignment: "bg-sky-50",
  student: "bg-teal-50",
  user: "bg-indigo-50",
  report: "bg-emerald-50",
  billing: "bg-amber-50",
  system: "bg-slate-100",
};

// ─── Preview notifications per role ──────────────────────────────────────────

const STUDENT_NOTIFS: NotifItem[] = [
  {
    id: 1,
    type: "achievement",
    title: "Badge Unlocked!",
    subtitle: "You earned the First Victory badge.",
    time: "2h ago",
    read: false,
  },
  {
    id: 2,
    type: "task",
    title: "Task Due Soon",
    subtitle: "Punctuation Drill is due in 6 hours.",
    time: "3h ago",
    read: false,
  },
  {
    id: 3,
    type: "streak",
    title: "7-Day Streak!",
    subtitle: "You've been learning 7 days in a row.",
    time: "8h ago",
    read: true,
  },
  {
    id: 4,
    type: "system",
    title: "New Feature Available",
    subtitle: "Check out the updated Progress page.",
    time: "1d ago",
    read: true,
  },
];

const TEACHER_NOTIFS: NotifItem[] = [
  {
    id: 1,
    type: "class",
    title: "Class Starting Soon",
    subtitle: "Advanced Grammar starts in 30 minutes.",
    time: "30m ago",
    read: false,
  },
  {
    id: 2,
    type: "assignment",
    title: "Assignment Submitted",
    subtitle: "12 students submitted Essay Draft #2.",
    time: "1h ago",
    read: false,
  },
  {
    id: 3,
    type: "student",
    title: "Student Question",
    subtitle: "Alice Johnson asked about Lesson 5.",
    time: "2h ago",
    read: true,
  },
  {
    id: 4,
    type: "system",
    title: "Platform Update",
    subtitle: "New grading tools are now available.",
    time: "4h ago",
    read: true,
  },
];

const ADMIN_NOTIFS: NotifItem[] = [
  {
    id: 1,
    type: "user",
    title: "New Teacher Registration",
    subtitle: "Carol White is pending approval.",
    time: "1h ago",
    read: false,
  },
  {
    id: 2,
    type: "billing",
    title: "Payment Failed",
    subtitle: "Account #4821 failed renewal.",
    time: "2h ago",
    read: false,
  },
  {
    id: 3,
    type: "report",
    title: "Weekly Report Ready",
    subtitle: "Platform activity report is ready.",
    time: "3h ago",
    read: true,
  },
  {
    id: 4,
    type: "system",
    title: "System Alert",
    subtitle: "Server CPU spiked above 85% at 09:42 UTC.",
    time: "5h ago",
    read: true,
  },
];

const NOTIFS_BY_ROLE: Record<Role, NotifItem[]> = {
  student: STUDENT_NOTIFS,
  teacher: TEACHER_NOTIFS,
  admin: ADMIN_NOTIFS,
};

// ─── Shared NotificationDropdown ─────────────────────────────────────────────

const NotificationDropdown = ({ role }: { role: Role }) => {
  const notifications = NOTIFS_BY_ROLE[role];
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className="relative outline-none cursor-pointer">
          <Bell className="w-5 h-5 text-slate-500" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-white text-[9px] font-bold leading-none">
                {unreadCount}
              </span>
            </span>
          )}
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 p-0 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <span className="text-sm font-semibold text-foreground">
            Notifications
          </span>
          {unreadCount > 0 && (
            <span className="text-xs text-primary font-medium cursor-pointer hover:underline">
              Mark all as read
            </span>
          )}
        </div>

        {/* List */}
        <div className="divide-y divide-border">
          {notifications.map((notif) => (
            <DropdownMenuItem
              key={notif.id}
              className="flex items-start gap-3 px-4 py-3 cursor-pointer focus:bg-muted/60 rounded-none"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${ICON_BG[notif.type]}`}
              >
                {ICON[notif.type]}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm leading-snug ${notif.read ? "text-muted-foreground" : "text-foreground font-medium"}`}
                >
                  {notif.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                  {notif.subtitle}
                </p>
                <p className="text-[11px] text-muted-foreground/70 mt-1">
                  {notif.time}
                </p>
              </div>
              {!notif.read && (
                <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
              )}
            </DropdownMenuItem>
          ))}
        </div>

        <DropdownMenuSeparator className="m-0" />

        {/* View all — always links to /notification */}
        <DropdownMenuItem className="rounded-none focus:bg-muted/60 p-0">
          <Link
            href="/notification"
            className="flex items-center justify-center gap-1.5 py-3 text-sm font-medium text-primary w-full cursor-pointer"
          >
            View all notifications
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// ─── Navbar ───────────────────────────────────────────────────────────────────

export const Navbar = () => {
  const router = useRouter();
  const { role } = useRole();
  const { mutate: signOut } = useSignOutMutation();
  const { data: myProfile } = useGetMyProfileQuery();
  if (!role) return null;
  const profileRoute =
    {
      admin: "/admin/profile",
      teacher: "/profile_teacher",
      student: "/profile",
    }[role] ?? "/profile";

  return (
    <nav className="h-16 border-b bg-white flex items-center justify-end px-8 gap-6 sticky top-0 z-10">
      {role === "student" && (
        <>
          {/* <div className="flex items-center gap-1 text-orange-500 font-bold">
            <Flame className="w-5 h-5 fill-current" />
            <span>12</span>
          </div> */}
          <div className="font-bold text-primary">{myProfile?.totalXp || 0} XP</div>
          <div className="h-8 w-px bg-slate-200" />
        </>
      )}

      {/* Notification dropdown — all roles */}
      <NotificationDropdown role={role} />

      {/* Avatar / profile menu */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 outline-none">
          <Avatar className="w-8 h-8">
            {myProfile?.avatarUrl && (
              <AvatarImage src={myProfile.avatarUrl} alt={`${myProfile.firstName} ${myProfile.lastName}`} />
            )}
            <AvatarFallback className="bg-primary text-white">
             {myProfile?.firstName?.charAt(0).toUpperCase()}{myProfile?.lastName?.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <ChevronDown className="w-4 h-4 text-slate-500" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem>
            <Link href={profileRoute} className="flex items-center gap-2">
              <User className="w-4 h-4" /> Profile
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() =>
              signOut(undefined, {
                onSuccess: () => {
                  router.refresh();
                  router.push("/signin");
                },
              })
            }
            className="text-red-500 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
};
