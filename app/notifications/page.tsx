import { notifications } from "@/lib/mock-data";
import { AlertTriangle, CheckCircle, Info, XCircle } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
  success: <CheckCircle className="h-5 w-5 text-emerald-500" />,
  info: <Info className="h-5 w-5 text-blue-500" />,
  error: <XCircle className="h-5 w-5 text-rose-500" />,
};

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Notifications</h1>
      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-start gap-4 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
            {iconMap[n.type]}
            <div className="flex-1">
              <p className="font-medium text-zinc-100">{n.title}</p>
              <p className="text-sm text-zinc-400">{n.message}</p>
            </div>
            <span className="text-xs text-zinc-500">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
