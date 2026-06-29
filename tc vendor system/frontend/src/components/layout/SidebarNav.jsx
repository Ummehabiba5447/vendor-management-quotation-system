import { NavLink } from 'react-router-dom';
import { navItems, settingsItem } from '../../data/navigation';

function NavItem({ item, onNavigate, showTooltip }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.path}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        [
          'group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
          showTooltip ? 'md:justify-center md:px-0 lg:justify-start lg:px-3' : '',
          isActive
            ? 'bg-primary-50 text-primary-700'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
        ].join(' ')
      }
    >
      {({ isActive }) => (
        <>
          {/* Active accent bar — color is never the only signal */}
          <span
            aria-hidden="true"
            className={`absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-primary-600 transition-opacity ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <Icon className="h-[18px] w-[18px] flex-shrink-0" strokeWidth={2} />
          <span className={showTooltip ? 'truncate md:hidden lg:inline' : 'truncate'}>
            {item.label}
          </span>

          {/* Tooltip only matters in the tablet icon-rail state (md but not lg) */}
          {showTooltip && (
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full top-1/2 z-20 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-150 md:group-hover:opacity-100 lg:opacity-0"
            >
              {item.label}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

/**
 * Shared nav list.
 * - `collapsible`: enables the icon-only tablet rail + hover tooltip.
 *   The mobile drawer renders this with collapsible=false (always full labels).
 * - `onNavigate`: called on link click — used by the mobile drawer to close itself.
 */
export default function SidebarNav({ onNavigate, collapsible = false }) {
  return (
    <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
      {navItems.map((item) => (
        <NavItem key={item.path} item={item} onNavigate={onNavigate} showTooltip={collapsible} />
      ))}

      <div className="mt-auto pt-4">
        <p
          className={`px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400 ${
            collapsible ? 'md:hidden lg:block' : ''
          }`}
        >
          Workspace
        </p>
        <NavItem item={settingsItem} onNavigate={onNavigate} showTooltip={collapsible} />
      </div>
    </nav>
  );
}