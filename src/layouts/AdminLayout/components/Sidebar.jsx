// import SidebarItem from './SidebarItem'
// import { ChevronsLeft, ChevronsRight } from 'lucide-react'

// const Sidebar = ({
//   menuItems,
//   activeMenu,
//   onMenuChange,
//   collapsed,
//   onToggleCollapsed,
// }) => {
//   return (
//     <aside
//       className={[
//         'shrink-0 border-r border-neutral-200 bg-gray-200 transition-[width]',
//         collapsed ? 'w-20' : 'w-64',
//       ].join(' ')}
//     >
//       <div className={collapsed ? 'px-3 py-4' : 'px-4 py-5'}>
//         <div
//           className={[
//             'relative overflow-hidden rounded-xl bg-gradient-to-br from-black via-gray-600 to-gray-600 text-white shadow-sm',
//             collapsed ? 'px-3 py-3' : 'px-2 py-4',
//           ].join(' ')}
//         >
//           <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />

//           <div
//             className={[
//               'relative flex',
//               collapsed
//                 ? 'flex-col items-center justify-center gap-3'
//                 : 'items-center gap-3',
//             ].join(' ')}
//           >
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
//               <span className="text-base font-bold">H!!</span>
//             </div>

//             {!collapsed ? (
//               <div className="min-w-0">
//                 <p className="truncate text-sm font-semibold tracking-wide">
//                   Hotel Management
//                 </p>
//                 <p className="truncate text-xs text-white/80">Admin Panel</p>
//               </div>
//             ) : null}

//             <button
//               type="button"
//               onClick={onToggleCollapsed}
//               aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
//               className={[
//                 'inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20',
//                 collapsed ? 'self-center' : 'ml-auto',
//               ].join(' ')}
//               title={collapsed ? 'Expand' : 'Collapse'}
//             >
//               {collapsed ? (
//                 <ChevronsRight className="h-4 w-4" />
//               ) : (
//                 <ChevronsLeft className="h-4 w-4" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       <nav className="px-2 pb-4">
//         {!collapsed ? (
//           <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
//             Menu
//           </p>
//         ) : null}

//         <div className="space-y-1">
//           {menuItems.map((item) => (
//             <SidebarItem
//               key={item.id}
//               label={item.label}
//               icon={item.icon}
//               active={item.id === activeMenu}
//               onClick={() => onMenuChange(item.id)}
//               collapsed={collapsed}
//             />
//           ))}
//         </div>
//       </nav>
//     </aside>
//   )
// }

// export default Sidebar



import SidebarItem from './SidebarItem'
import { ChevronsLeft, ChevronsRight } from 'lucide-react'

const Sidebar = ({
  menuItems,
  activeMenu,
  onMenuChange,
  collapsed,
  onToggleCollapsed,
}) => {
  return (
    <aside
      className={[
        'shrink-0 border-r border-neutral-200 bg-gray-200 transition-[width]',
        collapsed ? 'w-20' : 'w-60',
      ].join(' ')}
    >
      
      <div className="w-full">
        <div className="relative bg-gradient-to-br from-gray-400 via-gray-300 to-gray-300 text-gray-900 shadow-sm">
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]" />
          
          <div className={collapsed ? 'px-3 py-4' : 'px-4 py-5'}>
            <div
              className={[
                'relative flex',
                collapsed
                  ? 'flex-col items-center justify-center gap-3'
                  : 'items-center gap-3',
              ].join(' ')}
            >
              {/* Logo */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <span className="text-base font-bold">H!</span>
              </div>

              {/* Brand Name - Only show when expanded */}
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold tracking-wide">
                    Hotel Management
                  </p>
                  <p className="truncate text-xs text-gray-900/80">Admin Panel</p>
                </div>
              )}

              {/* Toggle Button */}
              <button
                type="button"
                onClick={onToggleCollapsed}
                aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className={[
                  'inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition hover:bg-white/20',
                  collapsed ? 'self-center' : 'ml-auto',
                ].join(' ')}
                title={collapsed ? 'Expand' : 'Collapse'}
              >
                {collapsed ? (
                  <ChevronsRight className="h-4 w-4" />
                ) : (
                  <ChevronsLeft className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="px-2 pb-4">
        {!collapsed ? (
          <p className="px-3 pb-2 pt-4 text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Menu
          </p>
        ) : (
          <div className="pt-4" /> /* Spacer when collapsed */
        )}

        <div className="space-y-1">
          {menuItems.map((item) => (
            <SidebarItem
              key={item.id}
              label={item.label}
              icon={item.icon}
              active={item.id === activeMenu}
              onClick={() => onMenuChange(item.id)}
              collapsed={collapsed}
            />
          ))}
        </div>
      </nav>
    </aside>
  )
}

export default Sidebar