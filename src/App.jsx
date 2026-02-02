import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { useAuth } from './context/AuthContext';

import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Support } from './pages/Support'; // New Import
import { RiderDashboard } from './pages/rider/RiderDashboard';
import { BikeRental } from './pages/rider/BikeRental';
import { CarRental } from './pages/rider/CarRental';
import { DriverDashboard } from './pages/driver/DriverDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

const RedirectHome = () => {
  const { user } = useAuth();
  if (user?.role === 'rider') return <Navigate to="/rider" />;
  if (user?.role === 'driver') return <Navigate to="/driver" />;
  if (user?.role === 'admin') return <Navigate to="/admin" />;
  return <Landing />;
};

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public Routes */}
        <Route path="/" element={<RedirectHome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/support" element={<Support />} />

        {/* Protected Routes */}
        <Route path="/rider" element={<ProtectedRoute allowedRoles={['rider']} />}>
          <Route index element={<RiderDashboard />} />
          <Route path="bikes" element={<BikeRental />} />
          <Route path="cars" element={<CarRental />} />
        </Route>

        <Route path="/driver" element={<ProtectedRoute allowedRoles={['driver']} />}>
          <Route index element={<DriverDashboard />} />
        </Route>

        <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route index element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
