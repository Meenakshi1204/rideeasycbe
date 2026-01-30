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
        <Route path="/support" element={<Support />} /> {/* New Route */}

        {/* Protected Routes */}
        <Route element={<ProtectedRoute allowedRoles={['rider']} />}>
          <Route path="/rider" element={<RiderDashboard />} />
          <Route path="/rider/bikes" element={<BikeRental />} />
          <Route path="/rider/cars" element={<CarRental />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['driver']} />}>
          <Route path="/driver" element={<DriverDashboard />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
