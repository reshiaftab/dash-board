import { Home, Users, UserCheck, LogOut, BarChart3, MessageSquare, Zap } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Dashboard', route: '/dashboard', active: false },
    { icon: Users, label: 'Manage Residents', route: '/manage-residents', active: false },
    { icon: UserCheck, label: 'Manage Service Providers', route: '/manage-service-providers', active: false },
    { icon: Zap, label: 'Bookings', route: '/bookings', active: false },
    { icon: MessageSquare, label: 'Ratings & Reviews', route: '/ratings-reviews', active: false },
    { icon: BarChart3, label: 'Reports & Analytics', route: '/reports', active: false },
  ];

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/login', { replace: true });
  };

  const handleMenuClick = (route) => {
    navigate(route);
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 rounded-lg p-2">
            <Home size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold text-gray-800">HomeEase</span>
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => handleMenuClick(item.route)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition text-sm ${
                  location.pathname === item.route
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <item.icon size={20} />
                <span className="truncate">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}
