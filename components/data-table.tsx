interface Column {
  key: string;
  label: string;
}

interface DataTableProps {
  columns: Column[];
  data: Record<string, string | number>[];
}

const statusColors: Record<string, string> = {
  completed: 'bg-emerald-500/20 text-emerald-500',
  delivered: 'bg-emerald-500/20 text-emerald-500',
  approved: 'bg-emerald-500/20 text-emerald-500',
  active: 'bg-emerald-500/20 text-emerald-500',
  in_stock: 'bg-emerald-500/20 text-emerald-500',
  pending: 'bg-amber-500/20 text-amber-500',
  in_transit: 'bg-amber-500/20 text-amber-500',
  low_stock: 'bg-amber-500/20 text-amber-500',
  failed: 'bg-rose-500/20 text-rose-500',
  rejected: 'bg-rose-500/20 text-rose-500',
  inactive: 'bg-rose-500/20 text-rose-500',
  out_of_stock: 'bg-rose-500/20 text-rose-500',
};

function formatStatus(value: string): string {
  return value.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function DataTable({ columns, data }: DataTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800 bg-zinc-900">
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 text-left font-medium text-zinc-400">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b border-zinc-800 last:border-0 hover:bg-zinc-900/50">
              {columns.map((col) => {
                const value = row[col.key];
                const isStatus = col.key === 'status';
                return (
                  <td key={col.key} className="px-4 py-3 text-zinc-300">
                    {isStatus && typeof value === 'string' ? (
                      <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[value] || 'bg-zinc-700 text-zinc-300'}`}>
                        {formatStatus(value)}
                      </span>
                    ) : (
                      value
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
