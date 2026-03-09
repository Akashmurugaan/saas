// import { Card, CardBody, CardHeader } from '../components/ui/Card'

// const SettingsPage = () => {
//   return (
//     <Card>
//       <CardHeader title="Settings" subtitle="Simple form layout (no backend)." />
//       <CardBody>
//         <form className="space-y-4">
//         <div className="space-y-1">
//           <label className="text-sm font-medium text-neutral-700">
//             Company name
//           </label>
//           <input
//             type="text"
//             defaultValue="RoomBook"
//             className="h-10 w-full rounded-md border border-neutral-200 px-3 text-sm outline-none focus:border-neutral-400"
//           />
//         </div>

//         <div className="space-y-1">
//           <label className="text-sm font-medium text-neutral-700">
//             Email notifications
//           </label>
//           <select className="h-10 w-full rounded-md border border-neutral-200 px-3 text-sm outline-none focus:border-neutral-400">
//             <option>Enabled</option>
//             <option>Disabled</option>
//           </select>
//         </div>

//         <button
//           type="button"
//           className="rounded-md bg-neutral-900 px-4 py-2 text-sm text-white hover:bg-neutral-800"
//         >
//           Save
//         </button>
//         </form>
//       </CardBody>
//     </Card>
//   )
// }

// export default SettingsPage



import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Building2, Mail, Bell, Save, RotateCcw } from "lucide-react"

const SettingsPage = () => {
  return (
    <Card>
      <CardHeader
        title="Settings"
        subtitle="Manage system preferences and company details."
      />
      <CardBody>
        <form className="space-y-6">
          {/* Company Info Section */}
          <div>
            <h3 className="text-sm font-semibold text-neutral-700 mb-4">
              Company Information
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <label className="text-sm font-medium text-neutral-700 flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-neutral-500" />
                  Company name
                </label>
                <input
                  type="text"
                  defaultValue="RoomBook"
                  className="h-10 w-full rounded-md border border-neutral-200 px-3 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              {/* Email */}
              <div className="space-y-1">
                <label className="text-sm font-medium text-neutral-700 flex items-center gap-2">
                  <Mail className="h-4 w-4 text-neutral-500" />
                  Contact Email
                </label>
                <input
                  type="email"
                  defaultValue="admin@roombook.com"
                  className="h-10 w-full rounded-md border border-neutral-200 px-3 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>

            </div>
          </div>

          {/* Notifications */}

          <div>
            <h3 className="text-sm font-semibold text-neutral-700 mb-4">
              Notifications
            </h3>

            <div className="flex items-center justify-between rounded-lg border border-neutral-200 p-4">

              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-neutral-500" />
                <div>
                  <p className="text-sm font-medium text-neutral-800">
                    Email Notifications
                  </p>
                  <p className="text-xs text-neutral-500">
                    Receive updates about bookings and reports
                  </p>
                </div>
              </div>

              <select className="h-9 rounded-md border border-neutral-200 px-3 text-sm outline-none focus:border-indigo-500">
                <option>Enabled</option>
                <option>Disabled</option>
              </select>

            </div>
          </div>

          {/* Actions */}

          <div className="flex gap-3 pt-2">

            <button
              type="button"
              className="flex items-center gap-2 rounded-md bg-gradient-to-r from-indigo-500 to-blue-500 px-4 py-2 text-sm text-white shadow hover:opacity-90"
            >
              <Save className="h-4 w-4" />
              Save Settings
            </button>

            <button
              type="button"
              className="flex items-center gap-2 rounded-md border border-neutral-200 px-4 py-2 text-sm hover:bg-neutral-100"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>

          </div>

        </form>

      </CardBody>

    </Card>
  )
}

export default SettingsPage
