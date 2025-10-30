import { useEffect, useState } from "react"
import { useAuth0 } from "@auth0/auth0-react"
import { Link, useNavigate } from "react-router-dom"

export default function ProfilePage() {
  const { getAccessTokenSilently } = useAuth0()
  const [profile, setProfile] = useState(null)
  const [noteCount, setNoteCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)
        const token = await getAccessTokenSilently()
        const res = await fetch("http://localhost:4000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (!res.ok) throw new Error("Failed to fetch profile")
        const data = await res.json()

        // handle both shapes { user, noteCount } or { user }
        const user = data.user || data
        setProfile(user)
        setNoteCount(data.noteCount ?? 0)

        if (!user) {
          navigate("/profilesetup")
        }
      } catch (err) {
        console.error("Profile fetch failed:", err)
        setError("❌ Could not load profile. Redirecting...")
        setTimeout(() => navigate("/profilesetup"), 1200)
      } finally {
        setLoading(false)
      }
    }
    fetchProfile()
  }, [getAccessTokenSilently, navigate])

  // Skeleton loader
  if (loading) {
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <div className="animate-pulse space-y-4 text-center">
          <div className="h-28 w-28 rounded-full bg-gray-200 mx-auto"></div>
          <div className="h-6 w-40 bg-gray-200 mx-auto"></div>
          <div className="h-4 w-24 bg-gray-200 mx-auto"></div>
          <div className="h-4 w-32 bg-gray-200 mx-auto"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return <p className="p-6 text-red-500 text-center">{error}</p>
  }

  if (!profile) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-600 mb-4">No profile found.</p>
        <Link
          to="/profilesetup"
          className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          Set up your profile
        </Link>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {/* Banner */}
      <div className="h-32 w-full bg-gradient-to-r from-purple-500 to-purple-700 rounded-t-2xl"></div>

      <div className="bg-white rounded-b-2xl shadow-md -mt-12 pt-16 pb-8 text-center">
        {/* Profile picture */}
        <div className="relative w-28 h-28 mx-auto mb-4">
          <img
            src={profile.profilePic || "/default-avatar.png"}
            alt={profile.name || "User"}
            className="w-28 h-28 rounded-full object-cover border-4 border-white shadow"
            loading="lazy"
          />
        </div>

        {/* Name + role */}
        <h2
          className="text-2xl font-semibold truncate max-w-xs mx-auto"
          title={profile.name || "Unnamed User"}
        >
          {profile.name || "Unnamed User"}
        </h2>
        <p className="text-sm mt-1">
          <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-medium">
            {profile.role || "No role set"}
          </span>
        </p>

        {/* Stats */}
        <div className="mt-4">
          <p className="text-lg font-medium">
             Notes uploaded:{" "}
            <span className="text-purple-700">{noteCount}</span>
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/upload"
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Share Notes
          </Link>
          <Link
            to="/explorenotes"
            className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition"
          >
            Explore Notes
          </Link>
        </div>

        <div className="mt-4">
          <Link
            to="/profilesetup"
            className="bg-gray-100 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            Update Profile
          </Link>
        </div>
      </div>
    </div>
  )
}
