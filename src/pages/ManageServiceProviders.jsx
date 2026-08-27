import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Check, XCircle, CheckCircle, Star } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

export default function ManageServiceProviders() {
  const [providers, setProviders] = useState([
    {
      id: 1,
      name: 'Bob Jones',
      email: 'bob@example.com',
      phone: '+1 234 567 9001',
      service: 'Plumbing',
      rating: 4.8,
      status: 'Active',
    },
    {
      id: 2,
      name: 'Alice Williams',
      email: 'alice@example.com',
      phone: '+1 234 567 9002',
      service: 'Cleaning',
      rating: 4.9,
      status: 'Active',
    },
    {
      id: 3,
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      phone: '+1 234 567 9003',
      service: 'Electrical',
      rating: 4.5,
      status: 'Active',
    },
    {
      id: 4,
      name: 'Diana Prince',
      email: 'diana@example.com',
      phone: '+1 234 567 9004',
      service: 'Carpentry',
      rating: 4.7,
      status: 'Inactive',
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const filteredProviders = providers.filter((provider) => {
    // Search filter
    const searchMatch = searchQuery === '' ||
      provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      provider.email.toLowerCase().includes(searchQuery.toLowerCase());

    // Status filter
    const statusMatch = statusFilter === 'All Status' || provider.status === statusFilter;

    return searchMatch && statusMatch;
  });

  const toggleProviderStatus = (id) => {
    setProviders((prevProviders) =>
      prevProviders.map((provider) =>
        provider.id === id
          ? { ...provider, status: provider.status === 'Active' ? 'Inactive' : 'Active' }
          : provider
      )
    );
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-6">
          {/* Search Input */}
          <div className="flex-1 max-w-lg relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search providers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-2.5 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Status Filter Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 w-36 cursor-pointer hover:bg-gray-50 transition"
            >
              <span>{statusFilter}</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>

            {/* Dropdown Panel */}
            {dropdownOpen && (
              <div className="absolute top-full right-0 z-50 w-36 bg-white border border-gray-200 rounded-xl py-1 mt-1 shadow-sm">
                {['All Status', 'Active', 'Inactive'].map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setStatusFilter(option);
                      setDropdownOpen(false);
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
        </div>

        {/* Providers Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Name</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Email</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Phone</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Service</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Rating</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Status</th>
                <th className="text-sm font-semibold text-gray-800 text-left py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProviders.length > 0 ? (
                filteredProviders.map((provider) => (
                  <tr key={provider.id} className="border-b border-gray-100">
                    <td className="py-4 text-gray-700">{provider.name}</td>
                    <td className="py-4 text-gray-700">{provider.email}</td>
                    <td className="py-4 text-gray-700">{provider.phone}</td>
                    <td className="py-4 text-gray-700">{provider.service}</td>
                    <td className="py-4 text-gray-700">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{provider.rating}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${
                          provider.status === 'Active'
                            ? 'bg-green-500 text-white'
                            : 'border border-gray-300 text-gray-600'
                        }`}
                      >
                        {provider.status}
                      </span>
                    </td>
                    <td className="py-4">
                      <button
                        onClick={() => toggleProviderStatus(provider.id)}
                        className="transition"
                      >
                        {provider.status === 'Active' ? (
                          <XCircle className="w-5 h-5 text-red-400 hover:text-red-600" />
                        ) : (
                          <CheckCircle className="w-5 h-5 text-green-500 hover:text-green-700" />
                        )}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="py-6 text-center text-gray-500">
                    No providers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
