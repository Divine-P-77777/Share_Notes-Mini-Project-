import { Link } from "react-router-dom"
import { FileUp, Users, Lock, Globe, ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12">
        {/* Text */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Share Your Notes <br /> With Ease & Control
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Upload your study notes, research papers, or important documents and
            share them securely. Control who gets access — whether it’s public
            for everyone or private for selected emails.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium shadow-lg transition"
          >
            <FileUp size={20} />
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Illustration (AI image placeholder) */}
        <div className="flex-1">
          <img
            src="https://png.pngtree.com/png-vector/20230327/ourmid/pngtree-notes-flat-icon-vector-png-image_6670892.png"
            alt="Sharing notes illustration"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold text-center mb-12">
          Why Use <span className="text-purple-600">Share Notes?</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
            <Globe className="text-purple-600 mb-4" size={32} />
            <h3 className="text-lg font-semibold mb-2">Public Sharing</h3>
            <p className="text-gray-600 text-sm">
              Make your notes accessible to everyone with just one click. Ideal
              for open collaboration.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
            <Lock className="text-purple-600 mb-4" size={32} />
            <h3 className="text-lg font-semibold mb-2">Private Access</h3>
            <p className="text-gray-600 text-sm">
              Restrict access to specific people by uploading a CSV of emails or
              adding them manually.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition">
            <Users className="text-purple-600 mb-4" size={32} />
            <h3 className="text-lg font-semibold mb-2">Easy Collaboration</h3>
            <p className="text-gray-600 text-sm">
              Share knowledge effortlessly with classmates, colleagues, or your
              community in just a few clicks.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-purple-600 text-white text-center py-10 px-4 rounded-3xl w-fit  mx-auto ">
        <h2 className="text-3xl font-bold mb-6">
          Ready to share your knowledge?
        </h2>
        <p className="mb-8 text-lg">
          Upload your first note today and start collaborating smarter.
        </p>
        <Link
          to="/upload"
          className="inline-flex items-center gap-2 bg-white text-purple-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium shadow-lg transition"
        >
          <FileUp size={20} />
          Upload a Note
        </Link>
      </section>
    </main>
  )
}
