import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus, ArrowRight } from 'lucide-react';
import { fetchQuotationRequests } from '../features/quotations/quotationSlice';
import QuotationRequestFormModal from '../components/quotations/QuotationRequestFormModal';
import StatusBadge from '../components/common/StatusBadge';

export default function QuotationsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { requests, status } = useSelector((state) => state.quotations);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchQuotationRequests());
  }, [dispatch]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-gray-900">Quotations</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
        >
          <Plus className="h-4 w-4" /> New Request
        </button>
      </div>

      {status === 'loading' && <p className="text-sm text-gray-400">Loading requests...</p>}
      {status === 'failed' && <p className="text-sm text-danger-600">Couldn't reach the API.</p>}
      {status === 'succeeded' && requests.length === 0 && (
        <p className="text-sm text-gray-400">No quotation requests yet — create one to get started.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {requests.map((r) => (
          <div key={r.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-xs">
            <h3 className="mb-1 text-sm font-semibold text-gray-900">{r.title}</h3>
            <p className="mb-3 line-clamp-2 text-xs text-gray-500">{r.description || 'No description'}</p>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {(r.quotations ?? []).map((q) => <StatusBadge key={q.id} status={q.status} />)}
            </div>
            <button
              onClick={() => navigate(`/comparison?request=${r.id}`)}
              className="flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700"
            >
              Compare responses <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {modalOpen && <QuotationRequestFormModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}
