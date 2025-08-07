import { Navigate, useLocation } from 'react-router-dom';

const requireAuth = <P extends object>(Component: React.ComponentType<P>) => {
  const AuthenticatedComponent = (props: P) => {
    const location = useLocation();
    const isAuthenticated = Boolean(localStorage.getItem("token"));

    if (!isAuthenticated) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <Component {...props} />;
  };

  return AuthenticatedComponent;
};

export default requireAuth;
