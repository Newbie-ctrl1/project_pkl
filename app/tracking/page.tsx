import { DataTable } from "@/components/data-table";
import { trackingItems } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID" },
  { key: "item", label: "Barang" },
  { key: "from", label: "Dari" },
  { key: "to", label: "Tujuan" },
  { key: "status", label: "Status" },
  { key: "updatedAt", label: "Update Terakhir" },
];

export default function TrackingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tracking Barang</h1>
      <DataTable columns={columns} data={trackingItems} />
    </div>
  );
}
