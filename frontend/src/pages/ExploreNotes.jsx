import { useEffect, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { Search, Share2 } from "lucide-react";
import { API_URL } from '../libs/api_url';

export default function ExploreNotes() {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchNotes = async () => {
      try {
        setLoading(true);
        const token = await getAccessTokenSilently();
        const res = await fetch(`${API_URL()}/api/notes`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error(`Failed: ${res.status}`);
        const data = await res.json();
        setNotes(data.notes || []);
      } catch (err) {
        console.error("Failed to fetch notes", err);
        setNotes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [isAuthenticated, getAccessTokenSilently]);

  // 🔎 Filter notes
  const displayedNotes = notes.filter((n) =>
    n.isPublic
      ? n.title?.toLowerCase().includes(search.trim().toLowerCase())
      : true
  );

  if (loading) {
    return (
      <div className="p-4 min-h-screen flex flex-col gap-4">
        <h2 className="text-2xl font-semibold text-purple-700">Explore Notes</h2>
        <div className="animate-pulse space-y-3">
          <div className="h-10 bg-gray-200 rounded-lg w-1/2"></div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 bg-gray-100 h-60"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!notes.length) {
    return (
      <div className="p-4 min-h-screen flex flex-col items-center justify-center text-center">
        <img
          src="/empty-notes.svg"
          alt="No notes"
          className="w-40 h-40 mb-4 opacity-80"
        />
        <p className="text-gray-600 text-lg">No notes available for you yet.</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4 text-purple-700">
        Explore Notes
      </h2>

      {/* Search bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search public notes by title..."
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          disabled={loading}
        />
      </div>

      {/* Notes grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {displayedNotes.length > 0 ? (
          displayedNotes.map((note) => (
            <div
              key={note._id}
              className="rounded-xl shadow-sm overflow-hidden border border-gray-200 bg-white hover:shadow-lg hover:scale-[1.02] transition cursor-pointer relative flex flex-col"
            >
              {/* Thumbnail */}
              <div
                className="aspect-[3/4] bg-gray-100 overflow-hidden"
                onClick={() => navigate(`/notes/${note._id}`)}
              >
                {note.publicId ? (
                  <img
                    src={`https://res.cloudinary.com/${import.meta.env.VITE_CLOUD_NAME}/image/upload/w_300,h_400,c_fill/${note.publicId}.jpg#page=1`}
                    alt={note.title || "Note preview"}
                    className="object-cover w-full h-full pointer-events-none select-none"
                    draggable={false}
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "/pdf-placeholder.png";
                    }}
                  />
                ) : (
                  <img
                    src="/pdf-placeholder.png"
                    alt="No preview"
                    className="object-contain w-16 h-16 opacity-70 mx-auto my-8"
                  />
                )}
              </div>

              {/* Card content */}
              <div className="p-3 flex flex-col flex-1">
                <h3
                  className="text-base font-semibold mb-1 truncate"
                  title={note.title || "Untitled"}
                >
                  {note.title || "Untitled"}
                </h3>

                {/* Uploader info */}
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={note.uploader?.profilePic || "/default-avatar.png"}
                    alt={note.uploader?.name || "User"}
                    className="w-7 h-7 rounded-full border object-cover"
                  />
                  <span className="text-sm text-gray-700 truncate">
                    {note.uploader?.name ||
                      note.uploader?.email ||
                      "Unknown"}
                  </span>
                </div>

                <p className="text-xs text-gray-500 mb-2">
                  {note.createdAt
                    ? new Date(note.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>

{/* Share button */}
{/* Share button */}
<button
  onClick={async (e) => {
    e.stopPropagation(); // prevent navigation

    const shareData = {
      title: note.title || "Shared Note",
      text: "Check out this note on ShareNotes!",
      url: `${window.location.origin}/notes/${note._id}`,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        console.log("Note shared successfully!");
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      // Fallback for browsers that don’t support Web Share API
      navigator.clipboard.writeText(shareData.url);
      alert("Link copied to clipboard!");
    }
  }}
  className="mt-auto flex items-center justify-center gap-1 text-sm text-purple-600 hover:text-purple-800"
>
  <Share2 size={16} /> Share
</button>

              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No public notes match your search.
          </p>
        )}
      </div>
    </div>
  );
}
