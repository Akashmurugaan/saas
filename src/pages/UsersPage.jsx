// import { Card, CardBody, CardHeader } from '../components/ui/Card'

// const UsersPage = () => {
//   const users = [
//     { id: 1, name: 'Asha', role: 'Admin' },
//     { id: 2, name: 'Rahul', role: 'Editor' },
//     { id: 3, name: 'Priya', role: 'Viewer' },
//   ]

//   return (
//     <Card>
//       <CardHeader title="Users" subtitle="Example list (static data)." />
//       <CardBody>
//         <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
//           <table className="w-full text-left text-sm">
//             <thead className="bg-neutral-50 text-neutral-600">
//               <tr>
//                 <th className="px-3 py-2 font-medium">Name</th>
//                 <th className="px-3 py-2 font-medium">Role</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((u) => (
//                 <tr key={u.id} className="border-t border-neutral-200">
//                   <td className="px-3 py-2">{u.name}</td>
//                   <td className="px-3 py-2">{u.role}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </CardBody>
//     </Card>
//   )
// }

// export default UsersPage


import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { useState } from "react"

const UsersPage = () => {

  const [search, setSearch] = useState("")

  const users = [
    { id: 1, name: 'Arun', email: 'arun@gmail.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Rahul', email: 'rahul@gmail.com', role: 'Editor', status: 'Inactive' },
    { id: 3, name: 'Priya', email: 'priya@gmail.com', role: 'Viewer', status: 'Active' },
  ]

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Card>
      <CardHeader title="Users" subtitle="Manage system users and permissions." />

      <CardBody>

        {/* Search */}
        <div className="mb-4 flex justify-between items-center">
          <input
            type="text"
            placeholder="Search users..."
            className="border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white px-4 py-2 rounded-lg text-sm shadow hover:opacity-90">
            + Add User
          </button>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">

            <thead className="bg-neutral-50 text-neutral-600">
              <tr>
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Role</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((u) => (
                <tr
                  key={u.id}
                  className="border-t border-neutral-200 hover:bg-neutral-50 transition"
                >
                  {/* User */}
                  <td className="px-4 py-3 flex items-center gap-3">
                    <div className="h-9 w-9 flex items-center justify-center rounded-full bg-gray-400 text-black font-semibold">
                      {u.name.charAt(0)}
                    </div>

                    <div>
                      <p className="font-medium text-neutral-800">{u.name}</p>
                      <p className="text-xs text-neutral-500">{u.email}</p>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-gray-700/70 px-2 py-1 text-xs font-medium text-white">
                      {u.role}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 text-xs rounded-md font-medium ${
                        u.status === "Active"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 text-right space-x-2">
                    <button className="text-indigo-600 hover:underline text-xs">
                      Edit
                    </button>
                    <button className="text-red-600 hover:underline text-xs">
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </CardBody>
    </Card>
  )
}

export default UsersPage