// import { Card, CardBody, CardHeader } from '../components/ui/Card'

// const ReportsPage = () => {
//   const reports = [
//     { id: 1, title: 'Sales Summary', status: 'Ready' },
//     { id: 2, title: 'User Activity', status: 'Pending' },
//     { id: 3, title: 'System Logs', status: 'Ready' },
//   ]

//   return (
//     <div className="space-y-4">
//       <Card>
//         <CardHeader title="Reports" subtitle="Example cards (static data)." />
//         <CardBody>
//           <p className="text-sm text-neutral-600">
//             Click any card to view the report (UI only).
//           </p>
//         </CardBody>
//       </Card>

//       <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//         {reports.map((r) => (
//           <div
//             key={r.id}
//             className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
//           >
//             <p className="font-medium">{r.title}</p>
//             <p className="mt-1 text-sm text-neutral-500">Status: {r.status}</p>
//             <button
//               type="button"
//               className="mt-3 rounded-md bg-neutral-900 px-3 py-2 text-sm text-white hover:bg-neutral-800"
//             >
//               View
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default ReportsPage

import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { BarChart3, Users, FileText, Download } from "lucide-react"

const ReportsPage = () => {

  const reports = [
    {
      id: 1,
      title: 'Sales Summary',
      description: 'Overview of total sales and revenue.',
      status: 'Ready',
      updated: '2 hours ago',
      icon: BarChart3
    },
    {
      id: 2,
      title: 'User Activity',
      description: 'Track user logins and interactions.',
      status: 'Pending',
      updated: '5 hours ago',
      icon: Users
    },
    {
      id: 3,
      title: 'System Logs',
      description: 'Monitor server logs and errors.',
      status: 'Ready',
      updated: '1 day ago',
      icon: FileText
    },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="Reports Dashboard"
          subtitle="Generate and view analytics reports."
        />
        <CardBody>
          <p className="text-sm text-neutral-600">
            Access system analytics, user activity, and sales reports.
          </p>
        </CardBody>
      </Card>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reports.map((r) => {
          const Icon = r.icon
          return (
            <div
              key={r.id}
              className="group rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <Icon className="h-5 w-5 text-black" />
                </div>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-md ${
                    r.status === "Ready"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {r.status}
                </span>
              </div>

              <h3 className="mt-4 font-semibold text-neutral-800">
                {r.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-500">
                {r.description}
              </p>
              <p className="mt-3 text-xs text-neutral-400">
                Updated {r.updated}
              </p>

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-md bg-gradient-to-r from-indigo-500 to-blue-500 px-3 py-2 text-sm text-white shadow hover:opacity-90">
                  View
                </button>
                <button className="flex items-center justify-center rounded-md border border-neutral-200 px-3 py-2 hover:bg-neutral-100">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>

    </div>
  )
}

export default ReportsPage
