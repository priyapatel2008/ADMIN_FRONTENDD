import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const PrivateRoute = () => {
  const token = localStorage.getItem("token")


  // Agar token hai → child route render hoga
  // Agar nahi hai → /login pe redirect hoga
  return token ? <Outlet /> : <Navigate to="/login"  />
}

export default PrivateRoute