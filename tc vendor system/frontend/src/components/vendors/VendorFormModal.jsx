import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { X } from 'lucide-react';
import { addVendor, updateVendor } from '../../features/vendors/vendorSlice';

const emptyForm = { vendor_name: '', company_name: '', email: '', contact_number: '', business_address: '' };

export default function VendorFormModal({ vendor, onClose }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(vendor ? { ...emptyForm, ...vendor } : emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const fields = [
    { key: 'vendor_name', label: 'Vendor name' },
    { key: 'company_name', label: 'Company name' },
    { key: 'email', label: 'Email address' },
    { key: 'contact_number', label: 'Contact number' },
    { key: 'business_address', label: 'Business address', type: 'textarea' },
  ];

  const validate = () => {
    const e = {};
    if (!form.vendor_name.trim()) e.vendor_name = 'Required';
    if (!form.company_name.trim()) e.company_name = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.contact_number.trim()) e.contact_number = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      if (vendor) {
        await dispatch(updateVendor({ id: vendor.id, data: form })).unwrap();
      } else {
        await dispatch(addVendor(form)).unwrap();
      }
      onClose();
    } catch {
      setErrors({ form: 'Something went wrong saving this vendor.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-gray-900/50 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">{vendor ? 'Edit Vendor' : 'Add Vendor'}</h2>
          <button type="button" onClick={onClose} className="rounded-md p-1 text-gray-400 hover:bg-gray-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col gap-3.5">
          {fields.map(({ key, label, type }) => (
            <div key={key}>
              <label className="mb-1.5 block text-xs font-semibold text-gray-700">{label}</label>
              {type === 'textarea' ? (
                <textarea
                  rows={3}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/15"
                />
              ) : (
                <input
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/15"
                />
              )}
              {errors[key] && <p className="mt-1 text-xs text-danger-600">{errors[key]}</p>}
            </div>
          ))}
          {errors.form && <p className="text-xs text-danger-600">{errors.form}</p>}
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
            {saving ? 'Saving...' : 'Save vendor'}
          </button>
        </div>
      </form>
    </div>
  );
}
