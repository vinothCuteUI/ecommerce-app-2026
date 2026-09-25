import React, { type ReactNode } from 'react'
import { useAppSelector } from '../hooks/storeRoot';
import { Navigate, useLocation } from 'react-router-dom';
import { selectUser } from '../store/authSlice';

interface ProtectedRoute {
    children: ReactNode
}
const ProtectedRoute = ({children}: ProtectedRoute) => {
    const user = useAppSelector(selectUser);
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <>{children}</>;
}

export default ProtectedRoute
