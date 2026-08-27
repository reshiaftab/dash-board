import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/AdminLogin';
import PrivateRoute from './components/PrivateRoute';
import Dashboard from './pages/Dashboard';
import ManageResidents from './pages/ManageResidents';
import ManageServiceProviders from './pages/ManageServiceProviders';
import BookingManagement from './pages/BookingManagement';
import RatingsAndReviews from './pages/RatingsAndReviews';
import ReportsAnalytics from './pages/ReportsAnalytics';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/manage-residents"
          element={
            <PrivateRoute>
              <ManageResidents />
            </PrivateRoute>
          }
        />
        <Route
          path="/manage-service-providers"
          element={
            <PrivateRoute>
              <ManageServiceProviders />
            </PrivateRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <PrivateRoute>
              <BookingManagement />
            </PrivateRoute>
          }
        />
        <Route
          path="/ratings-reviews"
          element={
            <PrivateRoute>
              <RatingsAndReviews />
            </PrivateRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <PrivateRoute>
              <ReportsAnalytics />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
