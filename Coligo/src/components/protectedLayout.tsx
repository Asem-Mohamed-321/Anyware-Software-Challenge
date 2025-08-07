// this layout wraps any nested route in requireAuth to make the code cleaner
import { Outlet } from 'react-router-dom';
import requireAuth from '../HOC/requireAuth';

const ProtectedLayout = () => {
  return <Outlet />;
};

export default requireAuth(ProtectedLayout);

