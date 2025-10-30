import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"
import { Home, FileUp, Search, User, LogIn, LogOut, Menu, X } from "lucide-react"

export default function Navbar() {
  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0()
  const location = useLocation()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { to: "/", label: "Home", icon: <Home size={18} /> },
    { to: "/upload", label: "Upload", icon: <FileUp size={18} /> },
    { to: "/explorenotes", label: "Explore", icon: <Search size={18} /> },
    { to: "/myprofile", label: "Profile", icon: <User size={18} /> },
  ]

  return (
    <nav className="bg-white shadow-md rounded-xl mb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="ShareNotes logo" className="w-8 h-8 object-contain" />
            <span className="text-xl font-bold text-purple-700">ShareNotes</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-6 items-center">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-1 text-sm font-medium transition ${
                  location.pathname === item.to
                    ? "text-purple-600"
                    : "text-gray-600 hover:text-purple-600"
                }`}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}
            {/* Auth Buttons */}
            {isAuthenticated ? (
              <button
                onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                className="flex items-center gap-1 px-4 py-1 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
              >
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <button
                onClick={() => loginWithRedirect()}
                className="flex items-center gap-1 px-4 py-1 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition"
              >
                <LogIn size={16} /> Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-purple-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-white border-t">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-2 py-2 px-3 rounded-md transition ${
                location.pathname === item.to
                  ? "bg-purple-100 text-purple-700"
                  : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <button
              onClick={() => {
                logout({ logoutParams: { returnTo: window.location.origin } })
                setIsOpen(false)
              }}
              className="w-full flex items-center gap-2 py-2 px-3 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <button
              onClick={() => {
                loginWithRedirect()
                setIsOpen(false)
              }}
              className="w-full flex items-center gap-2 py-2 px-3 rounded-md bg-purple-600 text-white hover:bg-purple-700 transition"
            >
              <LogIn size={16} /> Login
            </button>
          )}
        </div>
      )}
    </nav>
  )
}
