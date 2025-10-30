import { useEffect, useState } from "react"
import { useAuth0 } from "@auth0/auth0-react"
import { Pencil, Trash2, Share2 } from "lucide-react"
import { API_URL } from '../libs/api_url';
export default function MyNotesHistory({ onEditNote }) {
  const { getAccessTokenSilently } = useAuth0()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    fetchMyNotes()
  }, [])

  async function fetchMyNotes() {
    try {
      const token = await getAccessTokenSilently()
      const res = await fetch(`${API_URL()}/api/my-notes`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setNotes(data.notes || [])
    } catch (err) {
      console.error("Failed to fetch my notes", err)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this note?")) return
    try {
      setUpdatingId(id)
      const token = await getAccessTokenSilently()
      await fetch(`${API_URL()}/api/notes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      setNotes(notes.filter((n) => n._id !== id))
    } catch (err) {
      console.error("Delete failed", err)
    } finally {
      setUpdatingId(null)
    }
  }

  async function handleShare(note) {
    const shareData = {
      title: note.title || "Shared Note",
      text: "Check out this note on ShareNotes!",
      url: `${window.location.origin}/notes/${note._id}`,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
        console.log("Shared successfully!")
      } catch (err) {
        console.error("Share canceled or failed", err)
      }
    } else {
      await navigator.clipboard.writeText(shareData.url)
      alert("Link copied to clipboard!")
    }
  }

  if (loading) return <p className="p-4 text-gray-600">Loading your notes...</p>

  if (!notes.length)
    return (
      <p className="p-4 text-gray-600 text-center">
        You haven’t uploaded any notes yet.
      </p>
    )

  return (
    <div className="mt-10 p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-purple-700">
        📜 My Notes History
      </h2>

      <div className="overflow-x-auto rounded-lg border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr className="text-gray-700">
              <th className="p-3">Title</th>
              <th className="p-3">Created</th>
              <th className="p-3">Access</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
              <tr key={note._id} className="hover:bg-gray-50 transition">
                <td className="p-3 border-t font-medium">{note.title}</td>
                <td className="p-3 border-t text-gray-600">
                  {new Date(note.createdAt).toLocaleDateString()}
                </td>
                <td className="p-3 border-t">
                  {note.isPublic ? (
                    <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium">
                      Public
                    </span>
                  ) : (
                    <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700 font-medium">
                      Private
                    </span>
                  )}
                </td>
                <td className="p-3 border-t">
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => onEditNote(note)}
                      className="px-2 py-1 text-xs flex items-center gap-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(note._id)}
                      disabled={updatingId === note._id}
                      className="px-2 py-1 text-xs flex items-center gap-1 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                    <button
                      onClick={() => handleShare(note)}
                      className="px-2 py-1 text-xs flex items-center gap-1 bg-purple-600 text-white rounded hover:bg-purple-700"
                    >
                      <Share2 size={14} /> Share
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
