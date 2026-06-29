import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, ChevronDown, User, Settings, LogOut } from 'lucide-react';
import { logoutUser } from '../../features/auth/authSlice';
import useClickOutside from '../../hooks/useClickOutside';

// Replace with real data from the dashboard/notifications API once the backend is up.
const mockNotifications = [
  { id: 1, text: 'Bright Supplies submitted a quote for "Office furniture"', time: '2h ago', unread: true },
  { id: 2, text: 'Office furniture RFQ was approved', time: '5h ago', unread: true },
  { id: 3, text: 'New vendor Falcon Traders was added', time: '1d ago', unread: false },
];

export default function Navbar({ onOpenSidebar }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useClickOutside(notifRef, () => setNotifOpen(false));
  useClickOutside(profileRef, () => setProfileOpen(false));

  const unreadCount = mockNotifications.filter((n) => n.unread).length;

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate('/login');
  };

  // Get initials from user name
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
      <div className="flex flex-1 items-center gap-3">
        <button
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          className="rounded-md p-2 text-gray-500 hover:bg-gray-100 md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative w-full max-w-xs sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search vendors, quotations..."
            className="w-full rounded-md border border-gray-300 bg-gray-50 py-2 pl-9 pr-3 text-sm text-gray-700 placeholder:text-gray-400 focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary-500/15"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative rounded-md p-2 text-gray-500 hover:bg-gray-100"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-danger-600 ring-2 ring-white" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 z-30 mt-2 w-80 rounded-lg border border-gray-200 bg-white shadow-lg">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                <span className="text-sm font-semibold text-gray-900">Notifications</span>
                <button className="text-xs font-medium text-primary-600 hover:text-primary-700">
                  Mark all as read
                </button>
              </div>
              <ul className="max-h-72 overflow-y-auto">
                {mockNotifications.map((n) => (
                  <li
                    key={n.id}
                    className="flex gap-3 border-b border-gray-50 px-4 py-3 last:border-0 hover:bg-gray-50"
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 flex-shrink-0 rounded-full ${
                        n.unread ? 'bg-primary-600' : 'bg-gray-200'
                      }`}
                    />
                    <div>
                      <p className="text-sm text-gray-700">{n.text}</p>
                      <p className="mt-0.5 text-xs text-gray-400">{n.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen((v) => !v)}
            aria-label="Open user menu"
            aria-expanded={profileOpen}
            className="flex items-center gap-2 rounded-md p-1.5 hover:bg-gray-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary-600 text-xs font-semibold text-white">
              {getInitials(user?.name || 'User')}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold text-gray-800">{user?.name || 'User'}</span>
              <span className="block text-xs text-gray-400">{user?.email || ''}</span>
            </span>
            <ChevronDown className="hidden h-4 w-4 text-gray-400 sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 z-30 mt-2 w-48 rounded-lg border border-gray-200 bg-white py-1.5 shadow-lg">
              <a href="#" className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                <User className="h-4 w-4" /> Your profile
              </a>
              <a href="#" className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                <Settings className="h-4 w-4" /> Settings
              </a>
              <div className="my-1.5 border-t border-gray-100" />
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-danger-600 hover:bg-danger-50"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}