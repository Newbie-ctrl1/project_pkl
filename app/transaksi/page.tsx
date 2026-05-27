import { DataTable } from "@/components/data-table";
import { transactions } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID Transaksi" },
  { key: "customer", label: "Pelanggan" },
  { key: "amount", label: "Jumlah" },
  { key: "status", label: "Status" },
  { key: "date", label: "Tanggal" },
];

export default function TransaksiPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Transaksi</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          + Transaksi Baru
        </button>
      </div>
      <DataTable columns={columns} data={transactions} />
    </div>
  );
}
