const STYLES = {
  pending: 'bg-warning-50 text-warning-700',
  submitted: 'bg-info-50 text-info-700',
  approved: 'bg-success-50 text-success-700',
  rejected: 'bg-danger-50 text-danger-700',
};

const DOT_STYLES = {
  pending: 'bg-warning-600',
  submitted: 'bg-info-600',
  approved: 'bg-success-600',
  rejected: 'bg-danger-600',
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] ?? 'bg-gray-100 text-gray-600';
  const dot = DOT_STYLES[status] ?? 'bg-gray-400';

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${style}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {status}
    </span>
  );
}
