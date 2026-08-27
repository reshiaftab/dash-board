import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const ReportsAnalytics = () => {
  // Data for Bookings Over Time
  const bookingsOverTimeData = [
    { month: 'Jan', bookings: 42 },
    { month: 'Feb', bookings: 48 },
    { month: 'Mar', bookings: 55 },
    { month: 'Apr', bookings: 65 },
    { month: 'May', bookings: 75 },
    { month: 'Jun', bookings: 72 },
  ];

  // Data for Most Booked Services
  const mostBookedServicesData = [
    { service: 'Cleaning', count: 340 },
    { service: 'Plumbing', count: 270 },
    { service: 'Electrical', count: 200 },
    { service: 'Carpentry', count: 160 },
  ];

  // Data for Customer Satisfaction Trend
  const satisfactionTrendData = [
    { month: 'Jan', rating: 4.2 },
    { month: 'Feb', rating: 4.4 },
    { month: 'Mar', rating: 4.5 },
    { month: 'Apr', rating: 4.6 },
    { month: 'May', rating: 4.8 },
    { month: 'Jun', rating: 4.9 },
  ];

  // Data for Provider Activity Status
  const providerActivityData = [
    { provider: 'Bob Jones', active: 85, inactive: 15 },
    { provider: 'Alice Williams', active: 88, inactive: 12 },
    { provider: 'Charlie Brown', active: 65, inactive: 35 },
    { provider: 'Diana Prince', active: 78, inactive: 22 },
  ];

  return (
    <DashboardLayout>
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Total Bookings Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-sm text-gray-500 mb-2">Total Bookings</p>
          <p className="text-3xl font-bold text-gray-900 mb-3">72</p>
          <div className="flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm text-green-500 font-medium">+8.3% vs last month</span>
          </div>
        </div>

        {/* Customer Satisfaction Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-sm text-gray-500 mb-2">Customer Satisfaction</p>
          <p className="text-3xl font-bold text-gray-900 mb-3">4.8 / 5.0</p>
          <div className="flex items-center gap-1">
            <TrendingDown className="w-4 h-4 text-red-500" />
            <span className="text-sm text-red-500 font-medium">-0.1 vs last month</span>
          </div>
        </div>
      </div>

      {/* Bookings Over Time Chart */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Bookings Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={bookingsOverTimeData}>
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis domain={[0, 80]} stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
              }}
              formatter={(value) => [`${value} bookings`, 'Bookings']}
            />
            <Line
              type="monotone"
              dataKey="bookings"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom Row Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Most Booked Services */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Most Booked Services</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mostBookedServicesData}>
              <XAxis dataKey="service" stroke="#9CA3AF" />
              <YAxis domain={[0, 360]} stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
                formatter={(value) => [`${value} bookings`, 'Count']}
              />
              <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]}>
                {mostBookedServicesData.map((entry, index) => {
                  const colors = ['#2563eb', '#10b981', '#f59e0b', '#8b5cf6'];
                  return (
                    <Bar
                      key={`bar-${index}`}
                      dataKey="count"
                      fill={colors[index]}
                      radius={[8, 8, 0, 0]}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Customer Satisfaction Trend */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Customer Satisfaction Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={satisfactionTrendData}>
              <XAxis dataKey="month" stroke="#9CA3AF" />
              <YAxis domain={[0, 5]} stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                }}
                formatter={(value) => [`${value.toFixed(1)}/5.0`, 'Rating']}
              />
              <Line
                type="monotone"
                dataKey="rating"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={false}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Provider Activity Status */}
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Provider Activity Status</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={providerActivityData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 150, bottom: 5 }}
          >
            <XAxis type="number" domain={[0, 100]} stroke="#9CA3AF" />
            <YAxis dataKey="provider" type="category" width={140} stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
              }}
              formatter={(value) => `${value}%`}
            />
            <Legend
              wrapperStyle={{
                paddingTop: '20px',
              }}
              iconType="square"
            />
            <Bar dataKey="active" stackId="a" fill="#10b981" name="Active %" />
            <Bar dataKey="inactive" stackId="a" fill="#ef4444" name="Inactive %" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </DashboardLayout>
  );
};

export default ReportsAnalytics;
