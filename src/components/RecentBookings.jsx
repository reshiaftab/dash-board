const statusColors = {
  Completed: 'bg-green-100 text-green-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  'In Progress': 'bg-blue-100 text-blue-700',
};

export default function RecentBookings() {
  const bookings = [
    { resident: 'Sarah Smith', provider: 'Bob Jones', date: 'Apr 2, 2024', status: 'Completed' },
    { resident: 'John Doe', provider: 'Bob Jones', date: 'Apr 5, 2024', status: 'Completed' },
    { resident: 'Mike Johnson', provider: 'Alice Williams', date: 'Apr 8, 2024', status: 'Pending' },
    { resident: 'Emily Davis', provider: 'Charlie Brown', date: 'Apr 10, 2024', status: 'In Progress' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-800 mb-6">Recent Bookings</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Resident</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Provider</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition">
                <td className="py-4 px-4 text-gray-800 font-medium">{booking.resident}</td>
                <td className="py-4 px-4 text-gray-600">{booking.provider}</td>
                <td className="py-4 px-4 text-gray-600">{booking.date}</td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}>
                    {booking.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
