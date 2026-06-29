import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecentActivity } from '../features/dashboard/dashboardSlice';
import ActivityFeed from '../components/dashboard/ActivityFeed';

export default function ActivityLogsPage() {
  const dispatch = useDispatch();
  const { activity, status } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchRecentActivity());
  }, [dispatch]);

  return (
    <div>
      <h1 className="mb-5 text-xl font-bold text-gray-900">Activity Logs</h1>
      <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-xs">
        {status === 'failed' && <p className="text-sm text-danger-600">Couldn't reach the API.</p>}
        <ActivityFeed items={activity} />
      </div>
    </div>
  );
}
