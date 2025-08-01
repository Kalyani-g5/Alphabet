// Admin.tsx

import { FaCog, FaTachometerAlt, FaUsers, FaUserShield, FaArrowLeft } from 'react-icons/fa';
import { FiArrowDown, FiFilter } from 'react-icons/fi';

const groupAdmins = [
  {
    name: 'Ethan Carter',
    mobile: '+1-555-123-4567',
    email: 'ethan.carter@example.com',
    seats: 100,
  },
  {
    name: 'Olivia Bennett',
    mobile: '+1-555-987-6543',
    email: 'olivia.bennett@example.com',
    seats: 150,
  },
  {
    name: 'Noah Thompson',
    mobile: '+1-555-246-8013',
    email: 'noah.thompson@example.com',
    seats: 200,
  },
  {
    name: 'Ava Martinez',
    mobile: '+1-555-369-1470',
    email: 'ava.martinez@example.com',
    seats: 120,
  },
  {
    name: 'Liam Harris',
    mobile: '+1-555-789-0123',
    email: 'liam.harris@example.com',
    seats: 180,
  },
  {
    name: 'Sophia Clark',
    mobile: '+1-555-456-7890',
    email: 'sophia.clark@example.com',
    seats: 250,
  },
];

export default function AdminPanel() {
  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1e293b] flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 px-6 py-5 text-xl font-semibold">
            <div className="bg-[#3b82f6] p-2 rounded">
              <FaTachometerAlt className="text-white" />
            </div>
            Admin Panel
          </div>
          <nav className="flex flex-col gap-1 mt-4">
            <SidebarItem icon={<FaTachometerAlt />} label="Dashboard" active />
            <SidebarItem icon={<FaUsers />} label="Users" />
            <SidebarItem icon={<FaUserShield />} label="Groups" />
            <SidebarItem icon={<FaCog />} label="Settings" />
          </nav>
        </div>
        <div className="p-6 bg-[#0f172a] border-t border-gray-700">
          <div className="flex items-center gap-3">
            <div className="bg-green-600 h-10 w-10 rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div>
              <p className="font-medium">John Doe</p>
              <p className="text-sm text-gray-400">Super Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 px-10 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Group Admins</h1>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-sm">
            + Add Group Admin
          </button>
        </div>

        {/* Search, Filter, Sort */}
        <div className="bg-[#1e293b] rounded-lg shadow">
          <div className="p-4 flex justify-between items-center border-b border-slate-700">
            <input
              type="text"
              placeholder="Search Group Admins..."
              className="w-full max-w-md p-2 px-4 bg-[#334155] text-white rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex items-center gap-4 ml-4">
              <div className="flex items-center gap-1 text-gray-300 hover:text-white cursor-pointer">
                <FiFilter /> Filter
              </div>
              <div className="flex items-center gap-1 text-gray-300 hover:text-white cursor-pointer">
                <FiArrowDown /> Sort
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full table-auto text-left">
              <thead className="bg-[#334155] text-slate-300 text-sm uppercase">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Mobile</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Seat Allocation</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#475569]">
                {groupAdmins.map((admin, index) => (
                  <tr key={index} className="hover:bg-[#334155] transition-colors duration-150">
                    <td className="p-4 font-semibold">{admin.name}</td>
                    <td className="p-4">{admin.mobile}</td>
                    <td className="p-4 text-blue-400">{admin.email}</td>
                    <td className="p-4">{admin.seats}</td>
                    <td className="p-4 text-blue-500 hover:underline cursor-pointer">Edit</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center px-4 py-3 text-sm text-gray-300 border-t border-slate-700">
            <div>Showing 1 to 6 of 100 entries</div>
            <div className="flex items-center gap-2">
              <PaginationButton>&lt;</PaginationButton>
              <PaginationButton active>1</PaginationButton>
              <PaginationButton>2</PaginationButton>
              <span className="text-gray-500">...</span>
              <PaginationButton>10</PaginationButton>
              <PaginationButton>&gt;</PaginationButton>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Sidebar Item Component
function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 px-6 py-3 text-sm cursor-pointer transition ${
        active ? 'bg-blue-600 text-white font-semibold' : 'text-gray-300 hover:bg-blue-600 hover:text-white'
      }`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

// Pagination Button Component
function PaginationButton({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <button
      className={`px-3 py-1 rounded ${
        active ? 'bg-blue-600 text-white' : 'bg-[#1e293b] text-white border border-gray-600 hover:bg-[#334155]'
      }`}
    >
      {children}
    </button>
  );
}
