import {
  LayoutDashboard,
  Users,
  FileText,
  GitCompare,
  History,
  Settings,
} from 'lucide-react';

// `end: true` stops "/" from matching every nested route as active.
export const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard, end: true },
  { label: 'Vendors', path: '/vendors', icon: Users },
  { label: 'Quotations', path: '/quotations', icon: FileText },
  { label: 'Comparison', path: '/comparison', icon: GitCompare },
  { label: 'Activity Logs', path: '/activity-logs', icon: History },
];

// Rendered separately at the bottom of the nav, under a "Workspace" label.
export const settingsItem = { label: 'Settings', path: '/settings', icon: Settings };