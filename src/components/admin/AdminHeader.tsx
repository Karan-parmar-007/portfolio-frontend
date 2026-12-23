import { Menu } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { useAuth, useLogout } from '@/context/AuthContext'
import { ADMIN_NAV_ITEMS } from './adminNav'

export function AdminHeader({ onOpenNav }: { onOpenNav?: () => void }) {
  const { user } = useAuth()
  const logout = useLogout()
  const location = useLocation()
  const current =
    ADMIN_NAV_ITEMS.find((item) => {
      const end = 'end' in item && item.end
      return end
        ? location.pathname === item.to
        : location.pathname.startsWith(item.to)
    })?.label ?? 'Admin'

  return (
    <header className="flex items-center justify-between gap-2 border-b border-lightest-navy bg-light-navy/50 px-4 py-3 md:px-6 md:py-4">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="md:hidden"
          aria-label="Open navigation"
          onClick={onOpenNav}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="truncate text-lg font-semibold text-lightest-slate">{current}</h1>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
          <a href="/" target="_blank" rel="noreferrer">
            View site
          </a>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="max-w-[9rem] truncate sm:max-w-[14rem]">
              {user?.email ?? 'Account'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link to="/">Public site</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => void logout()}>
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
