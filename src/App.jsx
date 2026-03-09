import { useMemo, useState } from 'react'
import AdminLayout from './layouts/AdminLayout/AdminLayout'
import DashboardPage from './pages/DashboardPage'
import UsersPage from './pages/UsersPage'
import ReportsPage from './pages/ReportsPage'
import SettingsPage from './pages/SettingsPage'
import LoginPage from './pages/LoginPage'
import { LayoutDashboard, Users, FileText, Settings } from 'lucide-react'

const AUTH_STORAGE_KEY = 'constient_admin_auth'
const STATIC_USERNAME = 'admin'
const STATIC_PASSWORD = 'admin123'

const App = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard')
  const [isAuthed, setIsAuthed] = useState(() => {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) === '1'
  })

  const menuItems = useMemo(() => {
    return [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'users', label: 'Users', icon: Users },
      { id: 'reports', label: 'Reports', icon: FileText },
      { id: 'settings', label: 'Settings', icon: Settings },
    ]
  }, [])

  const activeLabel =
    menuItems.find((item) => item.id === activeMenu)?.label ?? 'Dashboard'

  const handleLogin = ({ username, password }) => {
    if (username !== STATIC_USERNAME || password !== STATIC_PASSWORD) {
      return { ok: false, message: 'Invalid username or password.' }
    }

    window.localStorage.setItem(AUTH_STORAGE_KEY, '1')
    setActiveMenu('dashboard')
    setIsAuthed(true)
    return { ok: true }
  }

  const handleLogout = () => {
    window.localStorage.removeItem(AUTH_STORAGE_KEY)
    setIsAuthed(false)
  }

  if (!isAuthed) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <AdminLayout
      title={activeLabel}
      menuItems={menuItems}
      activeMenu={activeMenu}
      onMenuChange={setActiveMenu}
      onLogout={handleLogout}
    >
      {activeMenu === 'dashboard' && <DashboardPage />}
      {activeMenu === 'users' && <UsersPage />}
      {activeMenu === 'reports' && <ReportsPage />}
      {activeMenu === 'settings' && <SettingsPage />}
    </AdminLayout>
  )
}

export default App
