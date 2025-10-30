// src/App.jsx
import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"
import UploadNotes from "./pages/UploadNotes.jsx"
import ProfileSetup from "./pages/ProfileSetup.jsx"
import ProfilePage from "./pages/ProfilePage.jsx"
import ExploreNotes from "./pages/ExploreNotes.jsx"
import NoteDetail from "./pages/NoteDetail.jsx"
import Navbar from "./components/Navbar.jsx"
import Home from "./pages/Home.jsx"
import Footer from "./components/Footer.jsx"

export default function App() {
  const { isAuthenticated, user } = useAuth0()
  const location = useLocation()

  // Hide navbar/footer for NoteDetail page
  const hideLayout = location.pathname.startsWith("/notes/")

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {!hideLayout && <Navbar />}

      <div className="flex-1 px-">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<UploadNotes />} />
          <Route path="/explorenotes" element={<ExploreNotes />} />
          <Route path="/profilesetup" element={<ProfileSetup />} />
          <Route path="/myprofile" element={<ProfilePage />} />
          <Route path="/notes/:id" element={<NoteDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {isAuthenticated && !hideLayout && (
          <div className="mt-4 text-sm text-gray-600 text-center">
            <p>
              Logged in as:{" "}
              <span className="font-medium">{user.email}</span>
            </p>
          </div>
        )}
      </div>

      {!hideLayout && <Footer />}
    </div>
  )
}
