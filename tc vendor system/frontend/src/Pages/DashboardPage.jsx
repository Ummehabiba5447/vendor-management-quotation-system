import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Users, FileText, Clock, CheckCircle2 } from 'lucide-react';
import { fetchDashboardSummary, fetchRecentActivity } from '../features/dashboard/dashboardSlice';
import StatCard from '../components/dashboard/StatCard';
import ActivityFeed from '../components/dashboard/ActivityFeed';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { summary, activity, status } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboardSummary());
    dispatch(fetchRecentActivity());
  }, [dispatch]);

  return (
    <div>
      <h1 className="mb-5 text-xl font-bold text-gray-900">Dashboard</h1>

      {status === 'failed' && (
        <p className="mb-4 text-sm text-danger-600">Couldn't reach the API — check the backend is running.</p>
      )}

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Users} label="Total Vendors" value={summary.total_vendors} tint="primary" />
        <StatCard icon={FileText} label="Active Quotations" value={summary.active_quotations} tint="info" />
        <StatCard icon={Clock} label="Pending" value={summary.pending_quotations} tint="warning" />
        <StatCard icon={CheckCircle2} label="Approved" value={summary.approved_quotations} tint="success" />
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-xs">
        <h2 className="mb-3 text-sm font-semibold text-gray-800">Recent Activity</h2>
        <ActivityFeed items={activity} />
      </div>
    </div>
  );
}
