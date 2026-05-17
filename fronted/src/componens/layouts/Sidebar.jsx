import {
  LayoutDashboard,
  Users,
  Bell,
  FileText,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-950 border-r border-slate-800 p-5">

      <h1 className="text-2xl font-bold text-cyan-400 mb-10">
        AI Attendance
      </h1>

      <div className="space-y-4">

        <button className="flex items-center gap-3 p-3 rounded-xl bg-cyan-500/20 w-full">
          <LayoutDashboard />
          Dashboard
        </button>

        <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 w-full">
          <Users />
          Students
        </button>

        <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 w-full">
          <Bell />
          Alerts
        </button>

        <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 w-full">
          <FileText />
          Reports
        </button>

        <button className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 w-full">
          <Settings />
          Settings
        </button>

      </div>
    </div>
  );
}