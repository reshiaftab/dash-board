import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Check, Eye } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

export default function BookingManagement() {
  const [bookings] = useState([
    {
      id: 'BK-001',
      resident: 'Sarah Smith',
      provider: 'Bob Jones',
      service: 'Plumbing',
      date: 'Apr 2, 2024',
      status: 'Completed',
    },
    {
      id: 'BK-002',
      resident: 'John Doe',
      provider: 'Bob Jones',
      service: 'Plumbing',
      date: 'Apr 5, 2024',
      status: 'Completed',
    },
    {
      id: 'BK-003',
      resident: 'Mike Johnson',
      provider: 'Alice Williams',
      service: 'Cleaning',
      date: 'Apr 8, 2024',
      status: 'Pending',
    },
    {
      id: 'BK-004',
      resident: 'Emily Davis',
      provider: 'Charlie Brown',
      service: 'Electrical',
      date: 'Apr 10, 2024',
      status: 'Active',
    },
    {
      id: 'BK-005',
      resident: 'Robert Wilson',
      provider: 'Alice Williams',
      service: 'Cleaning',
      date: 'Apr 12, 2024',
      status: 'Cancelled',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const statusDropdownRef = useRef(null);
  const categoryDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target)) {
        setStatusDropdownOpen(false);
      }
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target)) {
        setCategoryDropdownOpen(false);
      }
    };

    if (statusDropdownOpen || categoryDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [statusDropdownOpen, categoryDropdownOpen]);

  const filteredBookings = bookings.filter((booking) => {
    // Search filter
    const searchMatch = searchQuery === '' ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.resident.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.provider.toLowerCase().includes(searchQuery.toLowerCase());

    // Status filter
    const statusMatch = statusFilter === 'All Status' || booking.status === statusFilter;

    // Category filter
    const categoryMatch = categoryFilter === 'All Categories' || booking.service === categoryFilter;

    return searchMatch && statusMatch && categoryMatch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'Active':
        return 'bg-blue-100 text-blue-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        {/* Search Bar */}
        <div className="mb-4 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by resident, provider, or booking ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-2.5 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Filters Row */}
        <div className="flex gap-3 mb-6">
          {/* Status Dropdown */}
          <div className="relative" ref={statusDropdownRef}>
            <button
              onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 w-40 cursor-pointer hover:bg-gray-50 transition"
            >
              <span>{statusFilter}</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {statusDropdownOpen && (
              <div className="absolute top-full left-0 z-50 w-40 bg-white border border-gray-200 rounded-xl py-1 mt-1 shadow-sm">
                {['All Status', 'Pending', 'Active', 'Completed', 'Cancelled'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setStatusFilter(option);
                      setStatusDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-sm flex items-center justify-between cursor-pointer transition ${
                      statusFilter === option
                        ? 'bg-gray-100 text-gray-900 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{option}</span>
                    {statusFilter === option && <Check className="w-4 h-4 text-gray-700" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="relative" ref={categoryDropdownRef}>
            <button
              onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 w-40 cursor-pointer hover:bg-gray-50 transition"
            >
              <span>{categoryFilter}</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {categoryDropdownOpen && (
              <div className="absolute top-full left-0 z-50 w-40 bg-white border border-gray-200 rounded-xl py-1 mt-1 shadow-sm">
                {['All Categories', 'Cleaning', 'Plumbing', 'Electrical', 'Carpenter'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setCategoryFilter(option);
                      setCategoryDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-sm flex items-center justify-between cursor-pointer transition ${
                      categoryFilter === option
                        ? 'bg-gray-100 text-gray-900 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{option}</span>
                    {categoryFilter === option && <Check className="w-4 h-4 text-gray-700" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bookings Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Booking ID</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Resident</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Provider</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Service</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Date</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Status</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-100">
                    <td className="py-4 text-gray-700">{booking.id}</td>
                    <td className="py-4 text-gray-700">{booking.resident}</td>
                    <td className="py-4 text-gray-700">{booking.provider}</td>
                    <td className="py-4 text-gray-700">{booking.service}</td>
                    <td className="py-4 text-gray-700">{booking.date}</td>
                    <td className="py-4">
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => handleViewDetails(booking)}
                        className="transition"
                      >
                        <Eye className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-6 text-center text-gray-500">
                    No bookings found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Detail Modal */}
      {showModal && selectedBooking && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
            onClick={() => setShowModal(false)}
          />

          {/* Modal Box */}
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-120 max-w-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">Booking Details</h2>
                  <p className="text-sm text-gray-400 mt-1">Full details for booking {selectedBooking.id}</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-y-4 text-sm mb-6">
                <div>
                  <p className="text-gray-400 font-medium">Booking ID</p>
                  <p className="text-gray-800 font-medium mt-1">{selectedBooking.id}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Status</p>
                  <div className="mt-1">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(selectedBooking.status)}`}>
                      {selectedBooking.status}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Resident</p>
                  <p className="text-gray-800 font-medium mt-1">{selectedBooking.resident}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Provider</p>
                  <p className="text-gray-800 font-medium mt-1">{selectedBooking.provider}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Service</p>
                  <p className="text-gray-800 font-medium mt-1">{selectedBooking.service}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Date</p>
                  <p className="text-gray-800 font-medium mt-1">{selectedBooking.date}</p>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="w-full mt-6 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
