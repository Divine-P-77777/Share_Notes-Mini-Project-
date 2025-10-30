// import { useAuth0 } from "@auth0/auth0-react"
// import { Navigate, Outlet, useLocation } from "react-router-dom"
// import { useEffect, useState } from "react"

// export default function ProtectedRoute() {
//   const { isAuthenticated, getAccessTokenSilently } = useAuth0()
//   const [profile, setProfile] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const location = useLocation()

//   useEffect(() => {
//     const fetchProfile = async () => {
//       if (!isAuthenticated) {
//         setLoading(false)
//         return
//       }
//       try {
//         const token = await getAccessTokenSilently()
//         const res = await fetch("http://localhost:4000/api/users/me", {
//           headers: { Authorization: `Bearer ${token}` }
//         })
//         const data = await res.json()
//         setProfile(data.user)
//       } catch (err) {
//         console.error("Failed to fetch profile", err)
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetchProfile()
//   }, [isAuthenticated, getAccessTokenSilently])

//   if (loading) return <p className="p-4">Loading...</p>

//   if (!isAuthenticated) {
//     return <Navigate to="/" replace state={{ from: location }} />
//   }

//   // If profile incomplete → force profile setup
//   if (!profile?.role || !profile?.institute) {
//     if (location.pathname !== "/myprofile") {
//       return <Navigate to="/myprofile" replace />
//     }
//   }

//   // ✅ profile complete → continue
//   return <Outlet />
// }

import React from 'react'

const middleware = () => {
  return (
    <div>
      
    </div>
  )
}

export default middleware
