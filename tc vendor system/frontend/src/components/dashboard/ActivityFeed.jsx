function timeAgo(dateString) {
  const minutes = Math.floor((Date.now() - new Date(dateString).getTime()) / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function ActivityFeed({ items = [] }) {
  if (items.length === 0) {
    return <p className="text-sm text-gray-400">No recent activity yet.</p>;
  }

  return (
    <ul className="flex flex-col">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 border-b border-gray-50 py-2.5 last:border-0">
          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-400" />
          <p className="flex-1 text-sm text-gray-700">{item.text}</p>
          <span className="whitespace-nowrap text-xs text-gray-400">{timeAgo(item.at)}</span>
        </li>
      ))}
    </ul>
  );
}
