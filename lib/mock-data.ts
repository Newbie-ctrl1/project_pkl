export const stats = [
  { title: "Total Revenue", value: "$45,231.89", delta: "+20.1%", positive: true },
  { title: "Subscriptions", value: "+2,350", delta: "+180.1%", positive: true },
  { title: "Sales", value: "+12,234", delta: "+19%", positive: true },
  { title: "Active Now", value: "+573", delta: "-2.5%", positive: false },
];

export const lineChartData = [
  { label: "Jan", value: 4000 }, { label: "Feb", value: 3000 },
  { label: "Mar", value: 5000 }, { label: "Apr", value: 4500 },
  { label: "May", value: 6000 }, { label: "Jun", value: 5500 },
  { label: "Jul", value: 7000 }, { label: "Aug", value: 6500 },
  { label: "Sep", value: 8000 }, { label: "Oct", value: 7500 },
  { label: "Nov", value: 9000 }, { label: "Dec", value: 8500 },
];

export const barChartData = [
  { label: "Electronics", value: 4500 }, { label: "Clothing", value: 3200 },
  { label: "Home", value: 2800 }, { label: "Books", value: 1900 },
  { label: "Sports", value: 2400 }, { label: "Food", value: 3100 },
];

export const transactions = [
  { id: "TXN-001", customer: "Alice Johnson", amount: "$250.00", status: "completed", date: "2026-05-27" },
  { id: "TXN-002", customer: "Bob Smith", amount: "$120.50", status: "pending", date: "2026-05-26" },
  { id: "TXN-003", customer: "Carol White", amount: "$89.99", status: "completed", date: "2026-05-26" },
  { id: "TXN-004", customer: "David Brown", amount: "$340.00", status: "failed", date: "2026-05-25" },
  { id: "TXN-005", customer: "Eve Davis", amount: "$199.99", status: "completed", date: "2026-05-25" },
  { id: "TXN-006", customer: "Frank Miller", amount: "$75.00", status: "pending", date: "2026-05-24" },
  { id: "TXN-007", customer: "Grace Wilson", amount: "$420.00", status: "completed", date: "2026-05-24" },
  { id: "TXN-008", customer: "Henry Moore", amount: "$150.00", status: "completed", date: "2026-05-23" },
  { id: "TXN-009", customer: "Ivy Taylor", amount: "$95.50", status: "failed", date: "2026-05-23" },
  { id: "TXN-010", customer: "Jack Anderson", amount: "$280.00", status: "pending", date: "2026-05-22" },
];

export const trackingItems = [
  { id: "TRK-001", item: "Laptop Dell XPS 15", from: "Gudang A", to: "Kantor Pusat", status: "in_transit", updatedAt: "2026-05-27 10:30" },
  { id: "TRK-002", item: "Printer HP LaserJet", from: "Supplier", to: "Gudang B", status: "delivered", updatedAt: "2026-05-26 14:00" },
  { id: "TRK-003", item: "Monitor LG 27\"", from: "Gudang A", to: "Cabang Surabaya", status: "pending", updatedAt: "2026-05-26 09:15" },
  { id: "TRK-004", item: "Keyboard Logitech", from: "Supplier", to: "Gudang A", status: "in_transit", updatedAt: "2026-05-25 16:45" },
  { id: "TRK-005", item: "Mouse Razer", from: "Gudang B", to: "Kantor Pusat", status: "delivered", updatedAt: "2026-05-25 11:20" },
];

export const requestItems = [
  { id: "REQ-001", requester: "Andi Pratama", item: "Laptop ASUS VivoBook", qty: 2, status: "approved", date: "2026-05-27" },
  { id: "REQ-002", requester: "Sari Dewi", item: "Printer Canon", qty: 1, status: "pending", date: "2026-05-26" },
  { id: "REQ-003", requester: "Budi Santoso", item: "Monitor Samsung 24\"", qty: 3, status: "rejected", date: "2026-05-25" },
  { id: "REQ-004", requester: "Maya Putri", item: "Keyboard Mechanical", qty: 5, status: "approved", date: "2026-05-24" },
  { id: "REQ-005", requester: "Rizki Ramadhan", item: "Mouse Wireless", qty: 10, status: "pending", date: "2026-05-23" },
];

export const inventoryItems = [
  { id: "INV-001", name: "Laptop Dell XPS 15", category: "Electronics", stock: 24, minStock: 10, status: "in_stock" },
  { id: "INV-002", name: "Printer HP LaserJet", category: "Electronics", stock: 8, minStock: 5, status: "in_stock" },
  { id: "INV-003", name: "Monitor LG 27\"", category: "Electronics", stock: 3, minStock: 5, status: "low_stock" },
  { id: "INV-004", name: "Keyboard Logitech K380", category: "Accessories", stock: 0, minStock: 15, status: "out_of_stock" },
  { id: "INV-005", name: "Mouse Razer DeathAdder", category: "Accessories", stock: 45, minStock: 20, status: "in_stock" },
  { id: "INV-006", name: "Webcam Logitech C920", category: "Electronics", stock: 12, minStock: 8, status: "in_stock" },
];

export const users = [
  { id: "USR-001", name: "Andi Pratama", email: "andi@example.com", role: "Admin", status: "active" },
  { id: "USR-002", name: "Sari Dewi", email: "sari@example.com", role: "Staff", status: "active" },
  { id: "USR-003", name: "Budi Santoso", email: "budi@example.com", role: "Staff", status: "inactive" },
  { id: "USR-004", name: "Maya Putri", email: "maya@example.com", role: "Manager", status: "active" },
  { id: "USR-005", name: "Rizki Ramadhan", email: "rizki@example.com", role: "Staff", status: "active" },
];

export const notifications = [
  { id: 1, title: "Stok menipis", message: "Monitor LG 27\" tersisa 3 unit", type: "warning", time: "5 menit lalu" },
  { id: 2, title: "Request disetujui", message: "Request REQ-001 telah disetujui", type: "success", time: "1 jam lalu" },
  { id: 3, title: "Barang tiba", message: "Printer HP LaserJet telah sampai di Gudang B", type: "info", time: "2 jam lalu" },
  { id: 4, title: "Stok habis", message: "Keyboard Logitech K380 stok habis", type: "error", time: "3 jam lalu" },
  { id: 5, title: "User baru", message: "Rizki Ramadhan telah terdaftar", type: "info", time: "5 jam lalu" },
];
