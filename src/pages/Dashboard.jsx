import { useState, useRef, useEffect } from 'react';
import { Users, Briefcase, CheckCircle, Clock, UserCheck, Search, ChevronDown, Check, Star, XCircle } from 'lucide-react';
import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import DashboardLayout from '../components/DashboardLayout';
import StatCard from '../components/StatCard';
import RecentActivity from '../components/RecentActivity';
import RecentBookings from '../components/RecentBookings';

export default function Dashboard() {
  const [showResidentsModal, setShowResidentsModal] = useState(false);
  const [showProvidersModal, setShowProvidersModal] = useState(false);
  const [showActiveBookingsModal, setShowActiveBookingsModal] = useState(false);
  const [showCompletedServicesModal, setShowCompletedServicesModal] = useState(false);
  const [showPendingApprovalsModal, setShowPendingApprovalsModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchQueryProviders, setSearchQueryProviders] = useState('');
  const [searchQueryBookings, setSearchQueryBookings] = useState('');
  const [searchQueryCompletedServices, setSearchQueryCompletedServices] = useState('');
  const [searchQueryPending, setSearchQueryPending] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('today');
  const [filterPeriodProviders, setFilterPeriodProviders] = useState('Today');
  const [filterPeriodBookings, setFilterPeriodBookings] = useState('Today');
  const [filterPeriodCompletedServices, setFilterPeriodCompletedServices] = useState('Today');
  const [filterPeriodPending, setFilterPeriodPending] = useState('Today');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownOpenProviders, setDropdownOpenProviders] = useState(false);
  const [dropdownOpenBookings, setDropdownOpenBookings] = useState(false);
  const [dropdownOpenCompletedServices, setDropdownOpenCompletedServices] = useState(false);
  const [dropdownOpenPending, setDropdownOpenPending] = useState(false);
  const dropdownRef = useRef(null);
  const dropdownRefProviders = useRef(null);
  const dropdownRefBookings = useRef(null);
  const dropdownRefCompletedServices = useRef(null);
  const dropdownRefPending = useRef(null);

  const [pendingProviders, setPendingProviders] = useState([
    { id: 1, name: 'Robert Taylor', service: 'Plumbing', email: 'robert.taylor@example.com', phone: '+1 234 567 8909', registeredDate: '2024-04-07' },
    { id: 2, name: 'Daniel Rodriguez', service: 'Plumbing', email: 'daniel.rodriguez@example.com', phone: '+1 234 567 8913', registeredDate: '2024-04-07' },
    { id: 3, name: 'Emma Thompson', service: 'Cleaning', email: 'emma.thompson@example.com', phone: '+1 234 567 8917', registeredDate: '2024-03-15' },
    { id: 4, name: 'James Lee', service: 'Electrical', email: 'james.lee@example.com', phone: '+1 234 567 8921', registeredDate: '2024-03-15' },
    { id: 5, name: 'Sophia Martin', service: 'Carpenter', email: 'sophia.martin@example.com', phone: '+1 234 567 8925', registeredDate: '2024-01-10' },
  ]);
  const [approvedProviders, setApprovedProviders] = useState([]);
  const [rejectedProviders, setRejectedProviders] = useState([]);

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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRefProviders.current && !dropdownRefProviders.current.contains(event.target)) {
        setDropdownOpenProviders(false);
      }
    };

    if (dropdownOpenProviders) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpenProviders]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRefBookings.current && !dropdownRefBookings.current.contains(event.target)) {
        setDropdownOpenBookings(false);
      }
    };

    if (dropdownOpenBookings) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpenBookings]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRefCompletedServices.current && !dropdownRefCompletedServices.current.contains(event.target)) {
        setDropdownOpenCompletedServices(false);
      }
    };

    if (dropdownOpenCompletedServices) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpenCompletedServices]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRefPending.current && !dropdownRefPending.current.contains(event.target)) {
        setDropdownOpenPending(false);
      }
    };

    if (dropdownOpenPending) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpenPending]);

  const residents = [
    {
      id: 1,
      name: 'Sarah Smith',
      email: 'sarah@example.com',
      phone: '+1 234 567 8901',
      joined: 'Jan 15, 2026',
    },
    {
      id: 2,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234 567 8902',
      joined: 'Feb 20, 2026',
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      phone: '+1 234 567 8903',
      joined: 'Mar 10, 2026',
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily@example.com',
      phone: '+1 234 567 8904',
      joined: 'Apr 5, 2026',
    },
  ];

  const providers = [
    {
      id: 1,
      name: 'James Wilson',
      service: 'Plumbing',
      phone: '+1 234 567 8905',
      rating: 4.8,
      joined: '2024-04-07',
    },
    {
      id: 2,
      name: 'Michael Chen',
      service: 'Plumbing',
      phone: '+1 234 567 8909',
      rating: 4.5,
      joined: '2024-04-07',
    },
    {
      id: 3,
      name: 'Alice Williams',
      service: 'Cleaning',
      phone: '+1 234 567 9002',
      rating: 4.9,
      joined: '2024-03-15',
    },
    {
      id: 4,
      name: 'Charlie Brown',
      service: 'Electrical',
      phone: '+1 234 567 9003',
      rating: 4.5,
      joined: '2024-01-10',
    },
  ];

  const bookings = [
    {
      id: 1,
      residentName: 'Sarah Smith',
      providerName: 'James Wilson',
      service: 'Plumbing',
      date: '2024-04-07',
      time: '10:00 AM',
    },
    {
      id: 2,
      residentName: 'John Doe',
      providerName: 'Maria Garcia',
      service: 'Electrician',
      date: '2024-04-07',
      time: '2:00 PM',
    },
    {
      id: 3,
      residentName: 'Robert Wilson',
      providerName: 'Michael Chen',
      service: 'Plumbing',
      date: '2024-04-07',
      time: '3:00 PM',
    },
    {
      id: 4,
      residentName: 'Emily Davis',
      providerName: 'Alice Williams',
      service: 'Cleaning',
      date: '2024-03-15',
      time: '11:00 AM',
    },
    {
      id: 5,
      residentName: 'Mike Johnson',
      providerName: 'Charlie Brown',
      service: 'Electrical',
      date: '2024-01-10',
      time: '9:00 AM',
    },
  ];

  const completedServices = [
    {
      id: 1,
      residentName: 'Sarah Smith',
      providerName: 'Bob Jones',
      service: 'Plumbing',
      completedDate: '2024-04-07',
      rating: 4.8,
    },
    {
      id: 2,
      residentName: 'John Doe',
      providerName: 'Alice Williams',
      service: 'Cleaning',
      completedDate: '2024-04-07',
      rating: 4.9,
    },
    {
      id: 3,
      residentName: 'Mike Johnson',
      providerName: 'Charlie Brown',
      service: 'Electrical',
      completedDate: '2024-03-15',
      rating: 4.5,
    },
    {
      id: 4,
      residentName: 'Emily Davis',
      providerName: 'Bob Jones',
      service: 'Plumbing',
      completedDate: '2024-03-15',
      rating: 4.7,
    },
    {
      id: 5,
      residentName: 'Robert Wilson',
      providerName: 'Alice Williams',
      service: 'Cleaning',
      completedDate: '2024-01-10',
      rating: 4.6,
    },
  ];

  const filterResidents = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDate = today.getDate();

    return residents.filter((resident) => {
      // Parse date format like "Jan 15, 2024"
      const residentDate = new Date(resident.joined);

      // Filter by period
      let periodMatch = true;
      if (filterPeriod === 'today') {
        periodMatch = residentDate.getDate() === currentDate && 
                      residentDate.getMonth() === currentMonth && 
                      residentDate.getFullYear() === currentYear;
      } else if (filterPeriod === 'month') {
        periodMatch = residentDate.getMonth() === currentMonth && 
                      residentDate.getFullYear() === currentYear;
      } else if (filterPeriod === 'year') {
        periodMatch = residentDate.getFullYear() === currentYear;
      }

      // Filter by search query
      const searchMatch = searchQuery === '' || 
                          resident.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resident.email.toLowerCase().includes(searchQuery.toLowerCase());

      return periodMatch && searchMatch;
    });
  };

  const filterProviders = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDate = today.getDate();

    return providers.filter((provider) => {
      // Parse date format like "2024-04-07"
      const providerDate = new Date(provider.joined + 'T00:00:00');

      // Filter by period
      let periodMatch = true;
      if (filterPeriodProviders === 'Today') {
        periodMatch = providerDate.getDate() === currentDate && 
                      providerDate.getMonth() === currentMonth && 
                      providerDate.getFullYear() === currentYear;
      } else if (filterPeriodProviders === 'This Month') {
        periodMatch = providerDate.getMonth() === currentMonth && 
                      providerDate.getFullYear() === currentYear;
      } else if (filterPeriodProviders === 'This Year') {
        periodMatch = providerDate.getFullYear() === currentYear;
      }

      // Filter by search query
      const searchMatch = searchQueryProviders === '' || 
                          provider.name.toLowerCase().includes(searchQueryProviders.toLowerCase()) ||
                          provider.service.toLowerCase().includes(searchQueryProviders.toLowerCase()) ||
                          provider.phone.includes(searchQueryProviders);

      return periodMatch && searchMatch;
    });
  };

  const filterBookings = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDate = today.getDate();

    return bookings.filter((booking) => {
      // Parse date format like "2024-04-07"
      const bookingDate = new Date(booking.date + 'T00:00:00');

      // Filter by period
      let periodMatch = true;
      if (filterPeriodBookings === 'Today') {
        periodMatch = bookingDate.getDate() === currentDate && 
                      bookingDate.getMonth() === currentMonth && 
                      bookingDate.getFullYear() === currentYear;
      } else if (filterPeriodBookings === 'This Month') {
        periodMatch = bookingDate.getMonth() === currentMonth && 
                      bookingDate.getFullYear() === currentYear;
      } else if (filterPeriodBookings === 'This Year') {
        periodMatch = bookingDate.getFullYear() === currentYear;
      }

      // Filter by search query
      const searchMatch = searchQueryBookings === '' || 
                          booking.residentName.toLowerCase().includes(searchQueryBookings.toLowerCase()) ||
                          booking.providerName.toLowerCase().includes(searchQueryBookings.toLowerCase()) ||
                          booking.service.toLowerCase().includes(searchQueryBookings.toLowerCase());

      return periodMatch && searchMatch;
    });
  };

  const filterCompletedServices = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDate = today.getDate();

    return completedServices.filter((service) => {
      // Parse date format like "2024-04-07"
      const serviceDate = new Date(service.completedDate + 'T00:00:00');

      // Filter by period
      let periodMatch = true;
      if (filterPeriodCompletedServices === 'Today') {
        periodMatch = serviceDate.getDate() === currentDate && 
                      serviceDate.getMonth() === currentMonth && 
                      serviceDate.getFullYear() === currentYear;
      } else if (filterPeriodCompletedServices === 'This Month') {
        periodMatch = serviceDate.getMonth() === currentMonth && 
                      serviceDate.getFullYear() === currentYear;
      } else if (filterPeriodCompletedServices === 'This Year') {
        periodMatch = serviceDate.getFullYear() === currentYear;
      }

      // Filter by search query
      const searchMatch = searchQueryCompletedServices === '' || 
                          service.residentName.toLowerCase().includes(searchQueryCompletedServices.toLowerCase()) ||
                          service.providerName.toLowerCase().includes(searchQueryCompletedServices.toLowerCase()) ||
                          service.service.toLowerCase().includes(searchQueryCompletedServices.toLowerCase());

      return periodMatch && searchMatch;
    });
  };

  const filterPendingProviders = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    const currentDate = today.getDate();

    return pendingProviders.filter((provider) => {
      const providerDate = new Date(provider.registeredDate + 'T00:00:00');

      let periodMatch = true;
      if (filterPeriodPending === 'Today') {
        periodMatch = providerDate.getDate() === currentDate &&
                      providerDate.getMonth() === currentMonth &&
                      providerDate.getFullYear() === currentYear;
      } else if (filterPeriodPending === 'This Month') {
        periodMatch = providerDate.getMonth() === currentMonth &&
                      providerDate.getFullYear() === currentYear;
      } else if (filterPeriodPending === 'This Year') {
        periodMatch = providerDate.getFullYear() === currentYear;
      }

      const searchMatch = searchQueryPending === '' ||
                          provider.name.toLowerCase().includes(searchQueryPending.toLowerCase()) ||
                          provider.email.toLowerCase().includes(searchQueryPending.toLowerCase());

      return periodMatch && searchMatch;
    });
  };

  const approvePendingProvider = (provider) => {
    setPendingProviders((prev) => prev.filter((item) => item.id !== provider.id));
    setApprovedProviders((prev) => [...prev, provider]);
    console.log('Approved provider:', provider);
  };

  const rejectPendingProvider = (provider) => {
    setPendingProviders((prev) => prev.filter((item) => item.id !== provider.id));
    setRejectedProviders((prev) => [...prev, provider]);
    console.log('Rejected provider:', provider);
  };

  const filteredResidents = filterResidents();
  const stats = [
    { title: 'Total Residents', value: '600', icon: Users, color: 'blue' },
    { title: 'Total Providers', value: '250', icon: UserCheck, color: 'green' },
    { title: 'Active Bookings', value: '125', icon: Briefcase, color: 'purple' },
    { title: 'Completed Services', value: '1,847', icon: CheckCircle, color: 'green' },
    { title: 'Pending Approvals', value: `${pendingProviders.length}`, icon: Clock, color: 'orange' },
  ];

  const chartData = [
    { name: 'Cleaning', value: 35 },
    { name: 'Plumbing', value: 25 },
    { name: 'Electrical', value: 22 },
    { name: 'Carpenter', value: 18 },
  ];

  const colors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];

  return (
    <DashboardLayout>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            onClick={() => {
              if (stat.title === 'Total Residents') setShowResidentsModal(true);
              if (stat.title === 'Total Providers') setShowProvidersModal(true);
              if (stat.title === 'Active Bookings') setShowActiveBookingsModal(true);
              if (stat.title === 'Completed Services') setShowCompletedServicesModal(true);
              if (stat.title === 'Pending Approvals') setShowPendingApprovalsModal(true);
            }}
            className={stat.title === 'Total Residents' || stat.title === 'Total Providers' || stat.title === 'Active Bookings' || stat.title === 'Completed Services' || stat.title === 'Pending Approvals' ? 'cursor-pointer' : ''}
          >
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              color={stat.color}
            />
          </div>
        ))}
      </div>

      {/* Charts and Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Service Categories Chart */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-6">Service Categories</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {chartData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors[index] }}
                  />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
      </div>

      {/* Recent Bookings */}
      <RecentBookings />

      {/* Total Residents Modal */}
      {showResidentsModal && (
        <>
          {/* Overlay */}
          <div
            className="bg-black/40 fixed inset-0 z-50"
            onClick={() => setShowResidentsModal(false)}
          />

          {/* Modal Box */}
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-155 max-w-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Total Residents</h2>
                  <p className="text-sm text-gray-400 mt-1">View all residents registered in the system</p>
                </div>
                <button
                  onClick={() => setShowResidentsModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              {/* Filter & Search Row */}
              <div className="flex gap-3 mt-4 mb-4">
                {/* Search Input */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-gray-100 rounded-lg pl-12 pr-4 py-2 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                {/* Custom Dropdown Filter */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="w-36 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 cursor-pointer hover:bg-gray-50 transition"
                  >
                    <span>
                      {filterPeriod === 'today' ? 'Today' : filterPeriod === 'month' ? 'This Month' : 'This Year'}
                    </span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {/* Dropdown Panel */}
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 z-50 w-36 bg-white rounded-xl border border-gray-200 shadow-sm py-1 mt-1">
                      {[
                        { value: 'today', label: 'Today' },
                        { value: 'month', label: 'This Month' },
                        { value: 'year', label: 'This Year' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setFilterPeriod(option.value);
                            setDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-2.5 text-sm flex items-center justify-between cursor-pointer transition ${
                            filterPeriod === option.value
                              ? 'bg-gray-100 text-gray-900 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{option.label}</span>
                          {filterPeriod === option.value && (
                            <Check className="w-4 h-4 text-gray-700" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="border-b border-gray-100 mb-3" />

              {/* Residents Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Name</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Email</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Phone</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResidents.length > 0 ? (
                      filteredResidents.map((resident) => (
                        <tr key={resident.id} className="border-b border-gray-100">
                          <td className="py-3 text-gray-700">{resident.name}</td>
                          <td className="py-3 text-gray-700">{resident.email}</td>
                          <td className="py-3 text-gray-700">{resident.phone}</td>
                          <td className="py-3 text-gray-700">{resident.joined}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="py-6 text-center text-gray-500">
                          No residents found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Total Providers Modal */}
      {showProvidersModal && (
        <>
          {/* Overlay */}
          <div
            className="bg-black/40 fixed inset-0 z-50"
            onClick={() => setShowProvidersModal(false)}
          />

          {/* Modal Box */}
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-145 max-w-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Total Providers</h2>
                  <p className="text-sm text-gray-400 mt-1">View all service providers in the system</p>
                </div>
                <button
                  onClick={() => setShowProvidersModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              {/* Filter & Search Row */}
              <div className="flex gap-3 mt-5 mb-5">
                {/* Search Input */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQueryProviders}
                    onChange={(e) => setSearchQueryProviders(e.target.value)}
                    className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-2 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                {/* Custom Dropdown Filter */}
                <div className="relative" ref={dropdownRefProviders}>
                  <button
                    onClick={() => setDropdownOpenProviders(!dropdownOpenProviders)}
                    className="w-36 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 cursor-pointer hover:bg-gray-50 transition"
                  >
                    <span>{filterPeriodProviders}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {/* Dropdown Panel */}
                  {dropdownOpenProviders && (
                    <div className="absolute top-full left-0 z-50 w-36 bg-white rounded-xl border border-gray-200 shadow-sm py-1 mt-1">
                      {[
                        { value: 'Today', label: 'Today' },
                        { value: 'This Month', label: 'This Month' },
                        { value: 'This Year', label: 'This Year' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setFilterPeriodProviders(option.value);
                            setDropdownOpenProviders(false);
                          }}
                          className={`w-full px-4 py-2.5 text-sm flex items-center justify-between cursor-pointer transition ${
                            filterPeriodProviders === option.value
                              ? 'bg-gray-100 text-gray-900 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{option.label}</span>
                          {filterPeriodProviders === option.value && (
                            <Check className="w-4 h-4 text-gray-700" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="border-b border-gray-100 mb-3" />

              {/* Providers Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Name</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Service</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Phone</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Rating</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filterProviders().length > 0 ? (
                      filterProviders().map((provider) => (
                        <tr key={provider.id} className="border-b border-gray-100">
                          <td className="py-3 text-gray-700">{provider.name}</td>
                          <td className="py-3 text-gray-700">
                            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-md font-medium">
                              {provider.service}
                            </span>
                          </td>
                          <td className="py-3 text-gray-700">{provider.phone}</td>
                          <td className="py-3 text-gray-700">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span>{provider.rating}</span>
                            </div>
                          </td>
                          <td className="py-3 text-gray-700">{provider.joined}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="py-6 text-center text-gray-500">
                          No providers found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Active Bookings Modal */}
      {showActiveBookingsModal && (
        <>
          {/* Overlay */}
          <div
            className="bg-black/40 fixed inset-0 z-50"
            onClick={() => setShowActiveBookingsModal(false)}
          />

          {/* Modal Box */}
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-145 max-w-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Active Bookings</h2>
                  <p className="text-sm text-gray-400 mt-1">View all active bookings in progress</p>
                </div>
                <button
                  onClick={() => setShowActiveBookingsModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              {/* Filter & Search Row */}
              <div className="flex gap-3 mt-5 mb-2">
                {/* Search Input */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQueryBookings}
                    onChange={(e) => setSearchQueryBookings(e.target.value)}
                    className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-2 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                {/* Custom Dropdown Filter */}
                <div className="relative" ref={dropdownRefBookings}>
                  <button
                    onClick={() => setDropdownOpenBookings(!dropdownOpenBookings)}
                    className="w-36 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 cursor-pointer hover:bg-gray-50 transition"
                  >
                    <span>{filterPeriodBookings}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {/* Dropdown Panel */}
                  {dropdownOpenBookings && (
                    <div className="absolute top-full left-0 z-50 w-36 bg-white rounded-xl border border-gray-200 shadow-sm py-1 mt-1">
                      {[
                        { value: 'Today', label: 'Today' },
                        { value: 'This Month', label: 'This Month' },
                        { value: 'This Year', label: 'This Year' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setFilterPeriodBookings(option.value);
                            setDropdownOpenBookings(false);
                          }}
                          className={`w-full px-4 py-2.5 text-sm flex items-center justify-between cursor-pointer transition ${
                            filterPeriodBookings === option.value
                              ? 'bg-gray-100 text-gray-900 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{option.label}</span>
                          {filterPeriodBookings === option.value && (
                            <Check className="w-4 h-4 text-gray-700" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="border-b border-gray-100 mb-4 mt-3" />

              {/* Active Bookings Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Resident</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Provider</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Service</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Date</th>
                      <th className="text-sm font-semibold text-gray-800 text-left py-3">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filterBookings().length > 0 ? (
                      filterBookings().map((booking) => (
                        <tr key={booking.id} className="border-b border-gray-100">
                          <td className="py-3 text-gray-700">{booking.residentName}</td>
                          <td className="py-3 text-gray-700">{booking.providerName}</td>
                          <td className="py-3 text-gray-700">
                            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-md font-medium">
                              {booking.service}
                            </span>
                          </td>
                          <td className="py-3 text-gray-700">{booking.date}</td>
                          <td className="py-3 text-gray-700">{booking.time}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="py-6 text-center text-gray-500">
                          No active bookings found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Completed Services Modal */}
      {showCompletedServicesModal && (
        <>
          {/* Overlay */}
          <div
            className="bg-black/40 fixed inset-0 z-50"
            onClick={() => setShowCompletedServicesModal(false)}
          />

          {/* Modal Box */}
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-145 max-w-full">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Completed Services</h2>
                  <p className="text-sm text-gray-400 mt-1">View all completed service bookings</p>
                </div>
                <button
                  onClick={() => setShowCompletedServicesModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              {/* Filter & Search Row */}
              <div className="flex gap-3 mt-5 mb-2">
                {/* Search Input */}
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQueryCompletedServices}
                    onChange={(e) => setSearchQueryCompletedServices(e.target.value)}
                    className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-2 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                {/* Custom Dropdown Filter */}
                <div className="relative" ref={dropdownRefCompletedServices}>
                  <button
                    onClick={() => setDropdownOpenCompletedServices(!dropdownOpenCompletedServices)}
                    className="w-36 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 cursor-pointer hover:bg-gray-50 transition"
                  >
                    <span>{filterPeriodCompletedServices}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {/* Dropdown Panel */}
                  {dropdownOpenCompletedServices && (
                    <div className="absolute top-full left-0 z-50 w-36 bg-white rounded-xl border border-gray-200 shadow-sm py-1 mt-1">
                      {[
                        { value: 'Today', label: 'Today' },
                        { value: 'This Month', label: 'This Month' },
                        { value: 'This Year', label: 'This Year' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setFilterPeriodCompletedServices(option.value);
                            setDropdownOpenCompletedServices(false);
                          }}
                          className={`w-full px-4 py-2.5 text-sm flex items-center justify-between cursor-pointer transition ${
                            filterPeriodCompletedServices === option.value
                              ? 'bg-gray-100 text-gray-900 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{option.label}</span>
                          {filterPeriodCompletedServices === option.value && (
                            <Check className="w-4 h-4 text-gray-700" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="border-b border-gray-100 mb-4 mt-3" />

              {/* Completed Services Table */}
              <div className="overflow-x-auto">
                {filterCompletedServices().length > 0 ? (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Resident</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Provider</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Service</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Completed Date</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filterCompletedServices().map((service) => (
                        <tr key={service.id} className="border-b border-gray-100">
                          <td className="py-3 text-gray-700">{service.residentName}</td>
                          <td className="py-3 text-gray-700">{service.providerName}</td>
                          <td className="py-3 text-gray-700">
                            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-md font-medium">
                              {service.service}
                            </span>
                          </td>
                          <td className="py-3 text-gray-700">{service.completedDate}</td>
                          <td className="py-3 text-gray-700">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span>{service.rating}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-sm text-gray-400 text-center py-8">
                    No completed services found for the selected criteria
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Pending Approvals Modal */}
      {showPendingApprovalsModal && (
        <>
          <div
            className="bg-black/40 fixed inset-0 z-50"
            onClick={() => setShowPendingApprovalsModal(false)}
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-165 max-w-full">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Pending Approvals</h2>
                  <p className="text-sm text-gray-400 mt-1">Review and approve/reject provider registration requests</p>
                </div>
                <button
                  onClick={() => setShowPendingApprovalsModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-lg leading-none"
                >
                  ×
                </button>
              </div>

              <div className="flex gap-3 mt-5 mb-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQueryPending}
                    onChange={(e) => setSearchQueryPending(e.target.value)}
                    className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-2 text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <div className="relative" ref={dropdownRefPending}>
                  <button
                    onClick={() => setDropdownOpenPending(!dropdownOpenPending)}
                    className="w-36 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 bg-white flex items-center justify-between gap-2 cursor-pointer hover:bg-gray-50 transition"
                  >
                    <span>{filterPeriodPending}</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </button>

                  {dropdownOpenPending && (
                    <div className="absolute top-full left-0 z-50 w-36 bg-white rounded-xl border border-gray-200 shadow-sm py-1 mt-1">
                      {[
                        { value: 'Today', label: 'Today' },
                        { value: 'This Month', label: 'This Month' },
                        { value: 'This Year', label: 'This Year' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setFilterPeriodPending(option.value);
                            setDropdownOpenPending(false);
                          }}
                          className={`w-full px-4 py-2.5 text-sm flex items-center justify-between cursor-pointer transition ${
                            filterPeriodPending === option.value
                              ? 'bg-gray-100 text-gray-900 font-medium'
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          <span>{option.label}</span>
                          {filterPeriodPending === option.value && (
                            <Check className="w-4 h-4 text-gray-700" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="border-b border-gray-100 mb-4 mt-3" />

              <div className="overflow-x-auto">
                {filterPendingProviders().length > 0 ? (
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Provider Name</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Service</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Email</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Phone</th>
                        <th className="text-sm font-semibold text-gray-800 text-left py-3">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filterPendingProviders().map((provider) => (
                        <tr key={provider.id} className="border-b border-gray-100">
                          <td className="py-3 font-semibold text-gray-800">{provider.name}</td>
                          <td className="py-3 text-gray-700">
                            <span className="border border-gray-200 text-gray-700 text-xs px-2 py-0.5 rounded-md">
                              {provider.service}
                            </span>
                          </td>
                          <td className="py-3 text-gray-700">{provider.email}</td>
                          <td className="py-3 text-gray-700">{provider.phone}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => approvePendingProvider(provider)}
                                className="flex items-center gap-1 border border-green-500 text-green-600 text-xs px-3 py-1.5 rounded-full hover:bg-green-50 cursor-pointer font-medium"
                              >
                                <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                                Approve
                              </button>
                              <button
                                onClick={() => rejectPendingProvider(provider)}
                                className="flex items-center gap-1 border border-red-400 text-red-500 text-xs px-3 py-1.5 rounded-full hover:bg-red-50 cursor-pointer font-medium"
                              >
                                <XCircle className="w-3.5 h-3.5 text-red-400" />
                                Reject
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-sm text-gray-400 text-center py-8">
                    No pending approvals found
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

    </DashboardLayout>
  );
}