import Header from './components/Header'
import Sidebar from './components/Sidebar'
import { useState } from 'react'

const AdminLayout = ({
  title,
  menuItems,
  activeMenu,
  onMenuChange,
  onLogout,
  children,
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-indigo-50 to-fuchsia-50 text-neutral-900 ">
      <div className="mx-auto flex h-full max-w-6xl p-4 sm:p-6">
        <div className="flex h-full w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <Sidebar
          menuItems={menuItems}
          activeMenu={activeMenu}
          onMenuChange={onMenuChange}
          collapsed={sidebarCollapsed}
          onToggleCollapsed={() => setSidebarCollapsed((v) => !v)}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header title={title} onLogout={onLogout} />
          <main className="min-w-0 flex-1 overflow-y-auto scrollbar-hide bg-gray-50 p-4 sm:p-6">
            {children}
          </main>
        </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
