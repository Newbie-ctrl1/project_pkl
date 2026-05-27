export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="max-w-2xl space-y-6">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-semibold">Profile</h2>
          <div className="space-y-2">
            <label className="block text-sm text-zinc-400">Nama</label>
            <input
              type="text"
              defaultValue="Admin User"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-zinc-100 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm text-zinc-400">Email</label>
            <input
              type="email"
              defaultValue="admin@example.com"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-zinc-100 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Email notifications</span>
            <button className="h-6 w-11 rounded-full bg-blue-600 relative">
              <span className="absolute left-6 top-0.5 h-5 w-5 rounded-full bg-white" />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Push notifications</span>
            <button className="h-6 w-11 rounded-full bg-zinc-700 relative">
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white" />
            </button>
          </div>
        </div>
        <button className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium hover:bg-blue-700">
          Simpan Perubahan
        </button>
      </div>
    </div>
  );
}
