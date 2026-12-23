import { Navigate, Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';
import Browse from './pages/Browse.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Home from './pages/Home.jsx';
import ItemDetails from './pages/ItemDetails.jsx';
import Login from './pages/Login.jsx';
import MyClaims from './pages/MyClaims.jsx';
import MyReports from './pages/MyReports.jsx';
import Register from './pages/Register.jsx';
import ReportItem from './pages/ReportItem.jsx';
import ProtectedRoute, { GuestRoute } from './routes/ProtectedRoute.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route element={<GuestRoute />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="browse" element={<Browse />} />
          <Route path="items/:id" element={<ItemDetails />} />
          <Route path="items/:id/edit" element={<ReportItem />} />
          <Route path="report/:type" element={<ReportItem />} />
          <Route path="my-reports" element={<MyReports />} />
          <Route path="my-claims" element={<MyClaims />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
