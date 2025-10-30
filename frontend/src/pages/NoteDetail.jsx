import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react"
import { ArrowLeft, Download } from "lucide-react"
import { API_URL } from '../libs/api_url';

export default function NoteDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getAccessTokenSilently, user, isAuthenticated } = useAuth0()

  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const token = await getAccessTokenSilently()
        const res = await fetch(`${API_URL()}/api/notes/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (!res.ok) throw new Error("Access denied or note not found")
        const data = await res.json()
        setNote(data)
      } catch (err) {
        setNote(null)
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchNote()
  }, [id, getAccessTokenSilently])

  if (loading) return <p className="p-4 min-h-screen">Loading note...</p>
  if (!note) return <p className="p-4">❌ You don’t have access to this note.</p>

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-purple-600 text-white shadow-md">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 font-medium hover:text-gray-200"
        >
          <ArrowLeft size={20} /> Back
        </button>
        <h2 className="text-md font-semibold truncate max-w-xs">{note.title}</h2>
        {/* {note.url ? (
          <a
            href={note.url}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 bg-white text-purple-600 px-3 py-1 rounded-lg text-sm font-medium hover:bg-gray-100 transition"
          >
            <Download size={18} /> Download
          </a>
        ) : (
          <div className="w-20" /> // keeps layout aligned
        )} */}
      </div>

      {/* PDF Viewer */}
      <div className="flex-1 bg-black flex justify-center items-center">
        {note.url ? (
          <iframe
            src={`${note.url}#toolbar=0&navpanes=0&scrollbar=0`}
            title={note.title}
            width="90%"
            height="100%"
            className="border-0"
          />
        ) : (
          <p className="p-4 text-white">No PDF available for this note.</p>
        )}
      </div>


{note.uploader && (
  <footer className="flex items-center justify-between p-3 bg-purple-600 text-white shadow-inner">
    <div className="flex items-center gap-3">
      <img
        src={note.uploader.picture || "/logo.png"}
        alt={note.uploader.name}
        className="w-10 h-10 rounded-full border-2 border-white"
      />
      <span className="font-medium">{note.uploader.name}</span>
    </div>
    <p className="text-sm opacity-80">Uploaded by {note.uploader.name}</p>
  </footer>
)}

    </div>
  )
}
