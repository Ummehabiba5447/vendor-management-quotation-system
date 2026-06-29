import { Boxes } from 'lucide-react';
import SidebarNav from './SidebarNav';

/**
 * Visible md and up only. On mobile, MobileSidebar (the drawer) takes over instead.
 *   md  (768–1023px): w-16, icon-only rail with hover tooltips
 *   lg+ (≥1024px):    w-60, full sidebar with labels
 */
export default function Sidebar() {
  return (
    <aside
      className="hidden md:flex md:w-16 lg:w-60 flex-shrink-0 flex-col border-r border-gray-200 bg-white"
      aria-label="Primary navigation"
    >
      <div className="flex h-16 items-center gap-2.5 border-b border-gray-100 px-4 md:justify-center lg:justify-start">
        <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700">
          <Boxes className="h-4 w-4 text-white" strokeWidth={2.4} />
        </div>
        <span className="hidden text-[15px] font-bold text-gray-900 lg:inline">VendorFlow</span>
      </div>

      <SidebarNav collapsible />
    </aside>
  );
}