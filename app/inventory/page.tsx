import { StatCard } from "@/components/stat-card";
import { DataTable } from "@/components/data-table";
import { inventoryItems } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Nama Barang" },
  { key: "category", label: "Kategori" },
  { key: "stock", label: "Stok" },
  { key: "minStock", label: "Min Stok" },
  { key: "status", label: "Status" },
];

const inventoryStats = [
  { title: "Total Items", value: "6", delta: "+2", positive: true },
  { title: "In Stock", value: "4", delta: "", positive: true },
  { title: "Low Stock", value: "1", delta: "+1", positive: false },
  { title: "Out of Stock", value: "1", delta: "+1", positive: false },
];

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          + Tambah Barang
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {inventoryStats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>
      <DataTable columns={columns} data={inventoryItems} />
    </div>
  );
}
