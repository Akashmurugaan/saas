import {
  BedDouble,
  CalendarDays,
  IndianRupee,
  MapPin,
  ShoppingBag,
  Users,
} from 'lucide-react'
import StatCard from '../components/dashboard/StatCard'
import BarChart from '../components/dashboard/BarChart'
import { Card, CardBody, CardHeader } from '../components/ui/Card'

const DashboardPage = () => {
  const weekData = [
    { label: 'Mon', value: 12 },
    { label: 'Tue', value: 18 },
    { label: 'Wed', value: 10 },
    { label: 'Thu', value: 22 },
    { label: 'Fri', value: 16 },
    { label: 'Sat', value: 28 },
    { label: 'Sun', value: 20 },
  ]

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-500 px-5 py-5 text-white">
              <p className="text-sm font-medium text-white/80">Welcome back</p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                Admin Dashboard
              </h2>
              <p className="mt-1 text-sm text-white/80">
                Quick overview with simple charts and cards.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm">
                  <CalendarDays className="h-4 w-4" />
                  Today: 24 bookings
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm">
                  <MapPin className="h-4 w-4" />
                  City: Chennai
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm">
                  <BedDouble className="h-4 w-4" />
                  Rooms: 48
                </span>
              </div>
            </div>
            <CardBody>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-neutral-200 bg-white p-4">
                  <p className="text-sm font-medium text-neutral-900">
                    Quick tip
                  </p>
                  <p className="mt-1 text-xs text-neutral-600">
                    Use sidebar menus to switch pages.
                  </p>
                </div>
                <div className="rounded-xl border border-neutral-200 bg-white p-4">
                  <p className="text-sm font-medium text-neutral-900">
                    Notifications
                  </p>
                  <p className="mt-1 text-xs text-neutral-600">
                    Click the bell icon in header.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        <Card>
          <CardHeader title="Quick Actions" subtitle="Common admin tasks" />
          <CardBody className="space-y-2">
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-left text-sm shadow-sm transition hover:bg-neutral-50"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
                  <Users className="h-4 w-4" />
                </span>
                Add new user
              </span>
              <span className="text-neutral-400">→</span>
            </button>

            <button
              type="button"
              className="flex w-full items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-left text-sm shadow-sm transition hover:bg-neutral-50"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                Create booking
              </span>
              <span className="text-neutral-400">→</span>
            </button>

            <button
              type="button"
              className="flex w-full items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3 text-left text-sm shadow-sm transition hover:bg-neutral-50"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
                  <IndianRupee className="h-4 w-4" />
                </span>
                View revenue
              </span>
              <span className="text-neutral-400">→</span>
            </button>
          </CardBody>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Total Users" value="1,240" icon={Users} tone="indigo" />
        <StatCard label="New Orders" value="86" icon={ShoppingBag} tone="purple" />
        <StatCard label="Revenue" value="₹12,450" icon={IndianRupee} tone="amber" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardBody>
              <BarChart
                title="Bookings (Last 7 days)"
                subtitle="Simple bar chart (no library)"
                data={weekData}
              />
            </CardBody>
          </Card>
        </div>

        <Card>
          <CardHeader title="Recent Activity" subtitle="Latest updates" />
          <CardBody className="space-y-3">
            <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3">
              <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-neutral-900">
                  New booking created
                </p>
                <p className="mt-0.5 text-sm text-neutral-500">
                  Room 204 • 10 mins ago
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3">
              <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <Users className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-neutral-900">
                  User signed up
                </p>
                <p className="mt-0.5 text-sm text-neutral-500">
                  Priya • 1 hour ago
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3">
              <span className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white">
                <IndianRupee className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-neutral-900">
                  Payment received
                </p>
                <p className="mt-0.5 text-sm text-neutral-500">
                  ₹249 • Today
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage
