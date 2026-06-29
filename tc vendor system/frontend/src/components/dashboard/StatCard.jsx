const TINTS = {
  primary: 'bg-primary-50 text-primary-600',
  info: 'bg-info-50 text-info-700',
  warning: 'bg-warning-50 text-warning-700',
  success: 'bg-success-50 text-success-700',
};

export default function StatCard({ icon: Icon, label, value, tint = 'primary' }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-xs">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-md ${TINTS[tint] ?? TINTS.primary}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="text-2xl font-extrabold text-gray-900">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}
