import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  Bus,
  GraduationCap,
  Megaphone,
  Users,
  UserSquare2,
  ClipboardList,
  Award,
} from "lucide-react";

export type Module = {
  id: string;
  name: string;
  benefit: string;
  icon: LucideIcon;
  gradient: string;
  size: "large" | "medium" | "standard";
  illustration?: "ring" | "route";
};

export const modules: Module[] = [
  {
    id: "attendance",
    name: "Attendance",
    benefit: "Daily attendance with instant parent notifications.",
    icon: CalendarCheck,
    gradient: "from-emerald-500 to-cyan-500",
    size: "large",
    illustration: "ring",
  },
  {
    id: "bus-tracking",
    name: "Bus Tracking",
    benefit: "Live bus location, route, and pickup alerts.",
    icon: Bus,
    gradient: "from-amber-500 to-orange-500",
    size: "large",
    illustration: "route",
  },
  {
    id: "exams",
    name: "Exams & Results",
    benefit: "Schedule exams, enter marks, publish results instantly.",
    icon: GraduationCap,
    gradient: "from-cyan-500 to-blue-500",
    size: "medium",
  },
  {
    id: "notices",
    name: "Notices",
    benefit: "Send school-wide announcements straight to the parent app.",
    icon: Megaphone,
    gradient: "from-violet-500 to-blue-500",
    size: "medium",
  },
  {
    id: "teachers",
    name: "Teachers & Staff",
    benefit: "Staff profiles, assignments, and attendance.",
    icon: Users,
    gradient: "from-teal-500 to-emerald-500",
    size: "standard",
  },
  {
    id: "students",
    name: "Students & Parents",
    benefit: "Student records linked to parent accounts.",
    icon: UserSquare2,
    gradient: "from-blue-500 to-cyan-500",
    size: "standard",
  },
  {
    id: "daily-tasks",
    name: "Daily Tasks",
    benefit: "Homework, daily activities, and progress updates.",
    icon: ClipboardList,
    gradient: "from-fuchsia-500 to-pink-500",
    size: "standard",
  },
  {
    id: "achievements",
    name: "Achievements",
    benefit: "Track and celebrate student wins.",
    icon: Award,
    gradient: "from-yellow-500 to-amber-500",
    size: "standard",
  },
];
