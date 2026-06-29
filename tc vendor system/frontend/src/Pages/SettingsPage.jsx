export default function SettingsPage() {
  return (
    <div>
      <h1 className="mb-5 text-xl font-bold text-gray-900">Settings</h1>
      <div className="max-w-md rounded-lg border border-gray-200 bg-white p-5 shadow-xs">
        <h2 className="mb-4 text-sm font-semibold text-gray-800">Profile</h2>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">Name</label>
            <input defaultValue="Hira Rashid" className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">Role</label>
            <input
              defaultValue="Procurement Lead"
              disabled
              className="w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500"
            />
          </div>
        </div>
        <p className="mt-4 text-xs text-gray-400">
          Authentication isn't wired up yet — this is a placeholder until that bonus feature is built.
        </p>
      </div>
    </div>
  );
}
