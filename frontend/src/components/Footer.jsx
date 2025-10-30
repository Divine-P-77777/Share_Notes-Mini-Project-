import { Link } from "react-router-dom"
import { Github, Twitter, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/logo.png" alt="ShareNotes logo" className="w-8 h-8" />
            <span className="text-xl font-bold text-purple-700">ShareNotes</span>
          </div>
          <p className="text-gray-600 text-sm">
            A simple, smart, and secure way to share and explore study notes.  
            Built for students, teachers, and institutes. 📚
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-purple-600">Home</Link>
            </li>
            <li>
              <Link to="/upload" className="hover:text-purple-600">Upload Notes</Link>
            </li>
            <li>
              <Link to="/explorenotes" className="hover:text-purple-600">Explore Notes</Link>
            </li>
            <li>
              <Link to="/myprofile" className="hover:text-purple-600">Profile</Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-purple-600">Help Center</a>
            </li>
            <li>
              <a href="#" className="hover:text-purple-600">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-purple-600">Terms of Service</a>
            </li>
            <li>
              <a href="#" className="hover:text-purple-600">Community Guidelines</a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Connect With Us</h3>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-600">
              <Github size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-600">
              <Twitter size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-purple-600">
              <Linkedin size={20} />
            </a>
            <a href="mailto:support@sharenotes.com" className="text-gray-600 hover:text-purple-600">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t py-4 text-center text-sm text-gray-500 bg-gray-50">
        © {new Date().getFullYear()} <span className="font-semibold text-purple-700">ShareNotes</span>.  
        All rights reserved. | Built with ❤️ for learners.
      </div>
    </footer>
  )
}
