import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../Context/AuthContext.jsx';

const AdminRoute = ({ children }) => {
    const { authToken, user } = useContext(AuthContext);

    // Assuming user object has a role property or similar to identify admin
    // You might need to adjust this based on how you store user info in context
    const isAdmin = user && user.role === 'admin'; 

    return authToken && isAdmin ? children : <Navigate to="/admin" />;
};

export default AdminRoute;
