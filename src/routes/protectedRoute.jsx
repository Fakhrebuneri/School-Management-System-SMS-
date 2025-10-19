import {  Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getUserDetail } from '../Redux/Users/userSlice';

const ProtectedRoute = ({ children, requiredRole }) => {
  const user = useSelector(getUserDetail);
 console.log("user".user)
  if (!user || (user.role  && user?.role !== requiredRole)) {
    
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
