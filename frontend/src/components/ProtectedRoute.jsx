import { Navigate, Outlet } from 'react-router-dom';
import useAppStore from '../store/appStore';

export default function ProtectedRoute() {
  const token = useAppStore((state) => state.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
