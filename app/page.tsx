import { StatCard } from "@/components/stat-card";
import { LineChart } from "@/components/chart-line";
import { BarChart } from "@/components/chart-bar";
import { DataTable } from "@/components/data-table";
import { stats, lineChartData, barChartData, transactions } from "@/lib/mock-data";

const transactionColumns = [
  { key: "id", label: "ID" },
  { key: "customer", label: "Customer" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status" },
  { key: "date", label: "Date" },
];

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LineChart data={lineChartData} />
        <BarChart data={barChartData} />
      </div>
      <DataTable columns={transactionColumns} data={transactions} />
    </div>
  );
}
