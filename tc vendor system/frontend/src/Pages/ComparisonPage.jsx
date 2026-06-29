import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle } from 'lucide-react';
import { fetchQuotationRequest, submitQuotation, updateQuotationStatus } from '../features/quotations/quotationSlice';
import StatusBadge from '../components/common/StatusBadge';

function QuotationRow({ quotation, isBest, onSubmit, onApprove, onReject }) {
  const [amount, setAmount] = useState('');
  const isPending = quotation.status === 'pending';

  return (
    <tr className={`border-t border-gray-100 ${isBest ? 'bg-success-50' : ''}`}>
      <td className="px-5 py-3 text-sm font-medium text-gray-900">{quotation.vendor.vendor_name}</td>
      <td className="px-5 py-3 text-sm text-gray-600">{quotation.vendor.company_name}</td>
      <td className="px-5 py-3 text-sm">
        {isPending ? (
          <form
            onSubmit={(e) => { e.preventDefault(); if (amount) onSubmit(quotation.id, amount); }}
            className="flex items-center gap-1.5"
          >
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount"
              className="w-28 rounded-md border border-gray-300 px-2 py-1 text-xs focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/15"
            />
            <button type="submit" className="rounded-md bg-gray-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-gray-800">
              Record
            </button>
          </form>
        ) : (
          <span className="font-semibold text-gray-800">
            ${Number(quotation.amount).toLocaleString()}
            {isBest && (
              <span className="ml-2 rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-success-700">BEST</span>
            )}
          </span>
        )}
      </td>
      <td className="px-5 py-3"><StatusBadge status={quotation.status} /></td>
      <td className="px-5 py-3 text-right">
        {quotation.status === 'submitted' && (
          <div className="flex justify-end gap-2">
            <button
              onClick={() => onApprove(quotation.id)}
              className="rounded-md p-1.5 text-gray-400 hover:bg-success-50 hover:text-success-600"
              title="Approve"
            >
              <CheckCircle2 className="h-4 w-4" />
            </button>
            <button
              onClick={() => onReject(quotation.id)}
              className="rounded-md p-1.5 text-gray-400 hover:bg-danger-50 hover:text-danger-600"
              title="Reject"
            >
              <XCircle className="h-4 w-4" />
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}

export default function ComparisonPage() {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const requestId = searchParams.get('request');
  const { activeRequest } = useSelector((state) => state.quotations);

  useEffect(() => {
    if (requestId) dispatch(fetchQuotationRequest(requestId));
  }, [dispatch, requestId]);

  if (!requestId) {
    return <p className="text-sm text-gray-400">Pick a request from the Quotations page to compare responses.</p>;
  }
  if (!activeRequest) {
    return <p className="text-sm text-gray-400">Loading...</p>;
  }

  const quotations = activeRequest.quotations ?? [];
  const submittedAmounts = quotations.filter((q) => q.amount != null).map((q) => Number(q.amount));
  const lowest = submittedAmounts.length > 0 ? Math.min(...submittedAmounts) : null;

  return (
    <div>
      <h1 className="text-xl font-bold text-gray-900">{activeRequest.title}</h1>
      <p className="mb-5 text-sm text-gray-500">{activeRequest.description}</p>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              {['Vendor', 'Company', 'Amount', 'Status', ''].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {quotations.map((q) => (
              <QuotationRow
                key={q.id}
                quotation={q}
                isBest={q.amount != null && Number(q.amount) === lowest}
                onSubmit={(id, amount) =>
                  dispatch(submitQuotation({ id, amount, submission_date: new Date().toISOString().slice(0, 10) }))
                }
                onApprove={(id) => dispatch(updateQuotationStatus({ id, status: 'approved' }))}
                onReject={(id) => dispatch(updateQuotationStatus({ id, status: 'rejected' }))}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
