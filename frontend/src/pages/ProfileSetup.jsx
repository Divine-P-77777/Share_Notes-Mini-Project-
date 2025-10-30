// src/ProfileSetup.jsx
import { useEffect, useState } from "react"
import { useAuth0 } from "@auth0/auth0-react"
import { useNavigate } from "react-router-dom"
import { Pencil, Loader2 } from "lucide-react"
import { API_URL } from '../libs/api_url';

export default function ProfileSetup() {
  const { user, getAccessTokenSilently } = useAuth0()
  const [username, setUsername] = useState(user?.name || "")
  const [role, setRole] = useState("")
  const [profilePic, setProfilePic] = useState(null)
  const [status, setStatus] = useState("")
  const [loading, setLoading] = useState(false)
  const [isUpdate, setIsUpdate] = useState(false)
  const navigate = useNavigate()

  // Fetch existing profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = await getAccessTokenSilently()
        const res = await fetch("http://localhost:4000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error("Failed to fetch profile")
        const data = await res.json()

        if (data.user) {
          setUsername(data.user.name || "")
          setRole(data.user.role || "")
          setProfilePic(data.user.profilePic || null)
          setIsUpdate(true)
        }
      } catch (err) {
        console.error("❌ Failed to load profile:", err)
      }
    }
    fetchProfile()
  }, [getAccessTokenSilently])

  async function handleUploadPic(file) {
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("upload_preset", import.meta.env.VITE_PRESENT_NAME)

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
        { method: "POST", body: formData }
      )

      if (!res.ok) throw new Error("Cloudinary upload failed")

      const data = await res.json()
      if (!data.secure_url) throw new Error("Invalid Cloudinary response")

      return data.secure_url
    } catch (err) {
      console.error("❌ Cloudinary upload error:", err.message)
      throw err
    }
  }

  async function handleSave() {
    if (!role || !username.trim()) {
      setStatus("❌ Please fill in all required fields")
      return
    }

    setLoading(true)
    setStatus(isUpdate ? "Updating profile..." : "Saving profile...")
    try {
      const token = await getAccessTokenSilently()
      let picUrl = profilePic
      if (profilePic instanceof File) {
        picUrl = await handleUploadPic(profilePic)
      }

      const res = await fetch(`${API_URL()}/api/users/me`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: username, role, profilePic: picUrl }),
      })

      if (!res.ok) throw new Error("Failed to save profile")

      setStatus("✅ Profile saved successfully!")
      setTimeout(() => navigate("/myprofile"), 1200)
    } catch (err) {
      console.error(err)
      setStatus("❌ Failed to save profile")
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = username.trim() && role

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow-md min-h-screen">
      <h2 className="text-2xl font-semibold mb-6 text-center text-purple-700">
        {isUpdate ? "Update Your Profile" : "Setup Your Profile"}
      </h2>

      {/* Profile picture upload */}
      <div className="relative w-28 h-28 mx-auto mb-6">
        <img
          src={
            profilePic instanceof File
              ? URL.createObjectURL(profilePic)
              : profilePic || "/default-avatar.png"
          }
          alt={username || "Profile picture"}
          className="w-28 h-28 rounded-full object-cover border-4 border-purple-200 shadow"
        />
        <label
          htmlFor="profilePicInput"
          className="absolute bottom-2 right-2 bg-purple-600 text-white p-2 rounded-full cursor-pointer hover:bg-purple-700 transition"
          title="Change profile picture"
        >
          <Pencil size={16} />
        </label>
        <input
          id="profilePicInput"
          type="file"
          accept="image/*"
          onChange={(e) => setProfilePic(e.target.files[0])}
          className="hidden"
        />
      </div>

      {/* Username */}
      <label className="block mb-1 font-medium">Username</label>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter your name"
        className="w-full border p-2 rounded-lg mb-4 focus:ring-2 focus:ring-purple-500 outline-none"
      />

      {/* Role selection */}
      <p className="mb-2 font-medium">I am a:</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {["student", "teacher", "institute"].map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setRole(opt)}
            className={`p-4 border rounded-xl cursor-pointer capitalize transition text-center ${
              role === opt
                ? "bg-purple-600 text-white border-purple-600 shadow"
                : "hover:border-purple-400"
            }`}
          >
            {opt === "institute" ? "Institute / Org" : opt}
          </button>
        ))}
      </div>

      {/* Save button */}
      <button
        onClick={handleSave}
        disabled={loading || !isFormValid}
        className="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin mr-2" size={18} />
            Saving...
          </>
        ) : isUpdate ? (
          "Update Profile"
        ) : (
          "Save Profile"
        )}
      </button>

      {/* Status feedback */}
      {status && (
        <p
          className={`mt-4 text-sm text-center ${
            status.startsWith("✅")
              ? "text-green-600"
              : status.startsWith("❌")
              ? "text-red-600"
              : "text-gray-600"
          }`}
        >
          {status}
        </p>
      )}
    </div>
  )
}
