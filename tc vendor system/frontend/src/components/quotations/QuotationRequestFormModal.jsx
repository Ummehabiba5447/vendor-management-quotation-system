import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { fetchVendors } from '../../features/vendors/vendorSlice';
import { createQuotationRequest } from '../../features/quotations/quotationSlice';

export default function QuotationRequestFormModal({ onClose }) {
  const dispatch = useDispatch();
  const { list: vendors } = useSelector((state) => state.vendors);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (vendors.length === 0) dispatch(fetchVendors());
  }, [dispatch, vendors.length]);

  const toggleVendor = (id) => {
    setSelectedVendors((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!title.trim()) return setError('Give the request a title.');
    if (selectedVendors.length === 0) return setError('Select at least one vendor.');

    setSaving(true);
    try {
      await dispatch(createQuotationRequest({ title, description, vendor_ids: selectedVendors })).unwrap();
      onClose();
    } catch {
      setError('Something went wrong creating the request.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-gray-900/50 p-4">
      <form onSubmit={handleSubmit} className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">New Quotation Request</h2>
          <button type="button" onClick={onClose} className="rounded-md p-1 text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Office furniture for new floor"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/15"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What exactly do you need a quote for?"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/15"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-gray-700">Send to vendors</label>
            <div className="max-h-44 space-y-1 overflow-y-auto rounded-md border border-gray-200 p-2">
              {vendors.length === 0 && (
                <p className="px-2 py-1 text-sm text-gray-400">No vendors yet — add one first.</p>
              )}
              {vendors.map((v) => (
                <label key={v.id} className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={selectedVendors.includes(v.id)}
                    onChange={() => toggleVendor(v.id)}
                    className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700">
                    {v.vendor_name} <span className="text-gray-400">· {v.company_name}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
          {error && <p className="text-xs text-danger-600">{error}</p>}
        </div>

        <div className="mt-5 flex justify-end gap-2 border-t border-gray-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-md px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-60"
          >
            {saving ? 'Sending...' : 'Send request'}
          </button>
        </div>
      </form>
    </div>
  );
}
