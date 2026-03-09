import IconButton from '../../../components/ui/IconButton'
import SearchInput from '../../../components/ui/SearchInput'
import ProfileChip from '../../../components/ui/ProfileChip'
import { Bell } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'

const Header = ({ title, onLogout }) => {
  return (
    // <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-gray-200 backdrop-blur-md">
      <div className="flex items-center gap-3 px-4 py-4 sm:px-6">
        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold">{title}</h1>
          <p className="truncate text-sm tracking-wider text-neutral-500">Admin dashboard</p>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <SearchInput placeholder="Search..." />
          <IconButton ariaLabel="Notifications">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-gradient-to-br from-rose-500 to-amber-500" />
          </IconButton>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <ProfileChip name="Admin" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-50 w-44 overflow-hidden rounded-xl border border-neutral-200 bg-white p-1 text-sm shadow-lg"
              >
                <DropdownMenu.Item
                  onSelect={(e) => {
                    e.preventDefault()
                    onLogout?.()
                  }}
                  className="cursor-pointer select-none rounded-lg px-3 py-2 text-neutral-700 outline-none transition hover:bg-neutral-100 focus:bg-neutral-100"
                >
                  Logout
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </header>
  )
}

export default Header
