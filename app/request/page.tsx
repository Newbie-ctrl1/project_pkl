import { DataTable } from "@/components/data-table";
import { requestItems } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID Request" },
  { key: "requester", label: "Pemohon" },
  { key: "item", label: "Barang" },
  { key: "qty", label: "Jumlah" },
  { key: "status", label: "Status" },
  { key: "date", label: "Tanggal" },
];

export default function RequestPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Request Barang</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          + Buat Request
        </button>
      </div>
      <DataTable columns={columns} data={requestItems} />
    </div>
  );
}
