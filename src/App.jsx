import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './routes/ProtectedRoute'
import AppLayout from './layouts/AppLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import ClientProfile from './pages/ClientProfile'
import Placeholder from './pages/Placeholder'
export default function App() {
  return (<Routes>
    <Route path="/login" element={<Login />} />
    <Route element={<ProtectedRoute />}><Route element={<AppLayout />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/tracking" element={<Placeholder title="Tracking" text="Live shipment tracking will appear here once a tracking provider is connected." />} />
      <Route path="/load-planning" element={<Placeholder title="Load Planning" text="Plan vehicles and routes. This module is ready for its data service." />} />
      <Route path="/load-distribution" element={<Placeholder title="Load Distribution" text="Distribute cargo across vehicles. This module is ready for its data service." />} />
      <Route path="/shipments" element={<Placeholder title="Shipments" text="Create and manage shipments. Connect a shipments service to populate this page." />} />
      <Route path="/clients" element={<Clients />} />
      <Route path="/clients/:id" element={<ClientProfile />} />
      <Route path="/settings" element={<Placeholder title="Settings" text="Company, team and notification settings will live here." />} />
      <Route path="/profile" element={<Placeholder title="User Profile" text="Your account details will appear here." />} />
    </Route></Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>)
}
