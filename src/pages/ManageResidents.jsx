import { useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

export default function ManageResidents() {
  const [residents, setResidents] = useState([
    {
      id: 1,
      name: 'Sarah Smith',
      email: 'sarah@example.com',
      phone: '+1 234 567 8901',
      joined: 'Jan 15, 2024',
    },
    {
      id: 2,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234 567 8902',
      joined: 'Feb 20, 2024',
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1 234 567 8903',
      joined: 'Mar 10, 2024',
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily@example.com',
      phone: '+1 234 567 8904',
      joined: 'Apr 5, 2024',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedResident, setSelectedResident] = useState(null);

  // Filter residents by name
  const filteredResidents = residents.filter((resident) =>
    resident.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteClick = (resident) => {
    setSelectedResident(resident);
    setShowModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedResident) {
      setResidents(residents.filter((resident) => resident.id !== selectedResident.id));
      setShowModal(false);
      setSelectedResident(null);
    }
  };

  const handleCancel = () => {
    setShowModal(false);
    setSelectedResident(null);
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search residents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-800">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-800">Email</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-800">Phone</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-800">Joined</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-800">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredResidents.map((resident) => (
              <tr key={resident.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                <td className="py-4 px-4 text-gray-700">{resident.name}</td>
                <td className="py-4 px-4 text-gray-700">{resident.email}</td>
                <td className="py-4 px-4 text-gray-700">{resident.phone}</td>
                <td className="py-4 px-4 text-gray-700">{resident.joined}</td>
                <td className="py-4 px-4">
                  <div className="flex justify-center items-center">
                    <button
                      onClick={() => handleDeleteClick(resident)}
                      className="text-red-400 hover:text-red-600 cursor-pointer transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {filteredResidents.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No residents found</p>
        </div>
      )}
      </div>

      {/* Delete Confirmation Modal */}
      {showModal && selectedResident && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-96">
            <h2 className="text-lg font-semibold text-gray-900">Remove Resident</h2>
            <p className="text-sm text-gray-500 mt-2">
              Are you sure you want to remove <span className="font-medium text-gray-700">{selectedResident.name}</span> from the system? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={handleCancel}
                className="border border-gray-300 text-gray-700 rounded-lg px-4 py-2 text-sm hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="bg-red-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-red-700 transition"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
