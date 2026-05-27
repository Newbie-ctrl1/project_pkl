import { ArrowUp, ArrowDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  delta: string;
  positive: boolean;
}

export function StatCard({ title, value, delta, positive }: StatCardProps) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
      <p className="text-sm text-zinc-400">{title}</p>
      <p className="mt-1 text-2xl font-bold text-zinc-100">{value}</p>
      {delta && (
        <div className="mt-2 flex items-center gap-1">
          {positive ? (
            <ArrowUp className="h-3 w-3 text-emerald-500" />
          ) : (
            <ArrowDown className="h-3 w-3 text-rose-500" />
          )}
          <span className={`text-xs ${positive ? 'text-emerald-500' : 'text-rose-500'}`}>
            {delta}
          </span>
        </div>
      )}
    </div>
  );
}
