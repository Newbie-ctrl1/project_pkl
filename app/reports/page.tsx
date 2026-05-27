import { LineChart } from "@/components/chart-line";
import { BarChart } from "@/components/chart-bar";
import { lineChartData, barChartData } from "@/lib/mock-data";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Reports</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          Export PDF
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LineChart data={lineChartData} />
        <BarChart data={barChartData} />
      </div>
    </div>
  );
}
