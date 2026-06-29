import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { fetchVendors, deleteVendor } from '../features/vendors/vendorSlice';
import VendorFormModal from '../components/vendors/VendorFormModal';

export default function VendorsPage() {
  const dispatch = useDispatch();
  const { list, status } = useSelector((state) => state.vendors);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => dispatch(fetchVendors(search)), 300); // debounce search
    return () => clearTimeout(timer);
  }, [dispatch, search]);

  const openAdd = () => { setEditingVendor(null); setModalOpen(true); };
  const openEdit = (vendor) => { setEditingVendor(vendor); setModalOpen(true); };
  const handleDelete = (id) => {
    if (window.confirm('Delete this vendor? This cannot be undone.')) dispatch(deleteVendor(id));
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-gray-900">Vendors</h1>
        <button
          onClick={openAdd}
          className="flex items-center gap-1.5 rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
        >
          <Plus className="h-4 w-4" /> Add Vendor
        </button>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search vendors..."
          className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/15"
        />
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-xs">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              {['Vendor', 'Company', 'Email', 'Contact', 'Quotes', ''].map((h) => (
                <th key={h} className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {status === 'loading' && (
              <tr><td colSpan={6} className="px-5 py-6 text-center text-sm text-gray-400">Loading vendors...</td></tr>
            )}
            {status === 'failed' && (
              <tr><td colSpan={6} className="px-5 py-6 text-center text-sm text-danger-600">Couldn't reach the API.</td></tr>
            )}
            {status === 'succeeded' && list.length === 0 && (
              <tr><td colSpan={6} className="px-5 py-6 text-center text-sm text-gray-400">No vendors yet — add your first one.</td></tr>
            )}
            {list.map((v) => (
              <tr key={v.id} className="border-t border-gray-100 hover:bg-gray-25">
                <td className="px-5 py-3 text-sm font-medium text-gray-900">{v.vendor_name}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{v.company_name}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{v.email}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{v.contact_number}</td>
                <td className="px-5 py-3 text-sm text-gray-600">{v.quotations_count ?? 0}</td>
                <td className="px-5 py-3 text-right">
                  <button onClick={() => openEdit(v)} className="mr-2 rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-primary-600">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button onClick={() => handleDelete(v.id)} className="rounded-md p-1.5 text-gray-400 hover:bg-danger-50 hover:text-danger-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && <VendorFormModal vendor={editingVendor} onClose={() => setModalOpen(false)} />}
    </div>
  );
}
