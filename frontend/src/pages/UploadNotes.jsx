import { useState, useRef, useEffect } from "react"
import { useAuth0 } from "@auth0/auth0-react"
import { FileUp, Eye, Upload, Save, Lock, Unlock, X } from "lucide-react"
import MyNotesHistory from "./MyNotesHistory"
import { API_URL } from '../libs/api_url';

export default function UploadNotes() {
  const { getAccessTokenSilently } = useAuth0()
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState("")
  const [status, setStatus] = useState("")
  const [isPublic, setIsPublic] = useState(false)
  const [allowedEmails, setAllowedEmails] = useState([])
  const [emailInput, setEmailInput] = useState("")
  const [uploading, setUploading] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const fileInputRef = useRef()

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  // Pre-fill form on edit
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || "")
      setIsPublic(editingNote.isPublic || false)
      setAllowedEmails(editingNote.allowedEmails || [])
      setFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }, [editingNote])

  function addEmail(email) {
    if (email && emailRegex.test(email) && !allowedEmails.includes(email)) {
      setAllowedEmails([...allowedEmails, email])
    }
    setEmailInput("")
  }

  function removeEmail(email) {
    setAllowedEmails(allowedEmails.filter((e) => e !== email))
  }

  function handleCSV(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const lines = ev.target.result
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => emailRegex.test(l))
      setAllowedEmails((prev) => [...new Set([...prev, ...lines])])
    }
    reader.readAsText(file)
  }

  async function handleUpload() {
    if (!title.trim()) {
      setStatus("❌ Please enter a title")
      return
    }
    if (!isPublic && allowedEmails.length === 0) {
      setStatus("❌ Please add at least one email for private notes")
      return
    }
    if (!file && !editingNote) {
      setStatus("❌ Please select a file")
      return
    }

    setStatus(editingNote ? "Updating note..." : "Preparing upload...")
    setUploading(true)

    try {
      const token = await getAccessTokenSilently()

      let publicId = editingNote?.publicId
      let url = editingNote?.url

      // Upload file only if new one is selected
      if (file) {
        setStatus("Uploading to Cloudinary...")
        const sigRes = await fetch(`${API_URL()}/api/upload-signature`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        })
        const { cloudName, apiKey, timestamp, signature } = await sigRes.json()

        const formData = new FormData()
        formData.append("file", file)
        formData.append("api_key", apiKey)
        formData.append("timestamp", timestamp)
        formData.append("signature", signature)
        formData.append("folder", "notes")

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
          { method: "POST", body: formData }
        )
        const uploadData = await uploadRes.json()
        publicId = uploadData.public_id
        url = uploadData.secure_url
      }

      // Save metadata
      const method = editingNote ? "PUT" : "POST"
      const endpoint = editingNote
        ? `${API_URL()}/api/notes/${editingNote._id}`
        : `${API_URL()}/api/notes`

      await fetch(endpoint, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          publicId,
          url,
          mimeType: file?.type || editingNote?.mimeType,
          size: file?.size || editingNote?.size,
          isPublic,
          allowedEmails,
        }),
      })

      setStatus(editingNote ? "✅ Note updated!" : "✅ Upload complete!")
      setFile(null)
      setTitle("")
      setAllowedEmails([])
      setEditingNote(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
    } catch (err) {
      console.error(err)
      setStatus("❌ Upload failed")
    } finally {
      setUploading(false)
    }
  }

  const filePreviewUrl = file
    ? URL.createObjectURL(file)
    : editingNote?.url || null

  return (
    <>
      <div className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow-md">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          {editingNote ? <Save size={22} /> : <FileUp size={22} />}
          {editingNote ? "Edit Note" : "Upload a Note (PDF)"}
        </h2>

        {/* Title */}
        <label className="block mb-2 font-medium text-gray-700">Title</label>
        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mb-4 block w-full border p-2 rounded focus:ring-2 focus:ring-purple-500"
        />

        {/* File Upload with View */}
        <label className="block mb-2 font-medium text-gray-700">
          Upload PDF
        </label>
        <div className="flex items-center gap-3 mb-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="flex-1 border p-2 rounded"
          />
          {filePreviewUrl && (
            <button
              type="button"
              onClick={() => window.open(filePreviewUrl, "_blank")}
              className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center gap-1"
            >
              <Eye size={16} /> View
            </button>
          )}
        </div>
        <p className="text-xs text-gray-500 mb-4">
          Only PDF files are supported.
        </p>

        {/* Access Type */}
        <label className="flex items-center gap-2 mb-4 cursor-pointer">
          <input
            type="checkbox"
            checked={isPublic}
            onChange={() => setIsPublic(!isPublic)}
            className="h-4 w-4"
          />
          {isPublic ? (
            <span className="flex items-center gap-1 text-green-700">
              <Unlock size={16} /> Public (everyone can view)
            </span>
          ) : (
            <span className="flex items-center gap-1 text-yellow-700">
              <Lock size={16} /> Private (restricted access)
            </span>
          )}
        </label>

        {/* Private Emails */}
        {!isPublic && (
          <div className="mb-6">
            {/* Email chips */}
            <div className="flex flex-wrap gap-2 mb-3">
              {allowedEmails.map((email) => (
                <span
                  key={email}
                  className="px-2 py-1 bg-gray-100 border rounded-full text-sm flex items-center gap-2 shadow-sm"
                >
                  {email}
                  <button
                    type="button"
                    onClick={() => removeEmail(email)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>

            {/* Email input */}
            <div className="flex gap-2 mb-3">
              <input
                type="email"
                placeholder="Enter email and press Add"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 border p-2 rounded focus:ring-2 focus:ring-purple-500"
                onKeyDown={(e) => {
                  if (e.key === "Enter") addEmail(emailInput)
                }}
              />
              <button
                type="button"
                onClick={() => addEmail(emailInput)}
                className="px-3 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
              >
                Add
              </button>
            </div>

            {/* CSV upload */}
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Bulk Add via CSV
            </label>
            <input
              type="file"
              accept=".csv"
              onChange={handleCSV}
              className="block w-full border p-2 rounded cursor-pointer"
            />
            <p className="mt-1 text-xs text-gray-500">
              Upload a <span className="font-semibold">CSV file</span> with one
              email per line to quickly add multiple users.
            </p>
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={
            uploading ||
            !title.trim() ||
            (!isPublic && allowedEmails.length === 0) ||
            (!file && !editingNote)
          }
          className={`w-full py-2 rounded-lg text-white font-medium transition flex items-center justify-center gap-2 ${
            uploading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700"
          }`}
        >
          {uploading ? (
            <>
              <Upload size={18} className="animate-bounce" /> Uploading...
            </>
          ) : editingNote ? (
            <>
              <Save size={18} /> Update Note
            </>
          ) : (
            <>
              <Upload size={18} /> Upload
            </>
          )}
        </button>

        {status && (
          <p className="mt-3 text-sm text-gray-700 text-center">{status}</p>
        )}
      </div>

      {/* Pass callback for edit */}
      <MyNotesHistory onEditNote={setEditingNote} />
    </>
  )
}
