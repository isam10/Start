import Link from 'next/link'
export default function BookmarksPage() {
  const bookmarks = [
    { title: "Introduction to Machine Learning", type: "Session", date: "2 days ago" },
    { title: "JavaScript Array Methods", type: "Topic", date: "5 days ago" },
    { title: "Python Data Structures", type: "Session", date: "1 week ago" }
  ]

  return (
    <div className="main-content" style={{ color: '#111827' }}>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>Bookmarks</h1>
        <p className="mb-8" style={{ color: '#4b5563' }}>Your saved learning content and favorite sessions</p>
        
        <div className="space-y-4">
          {bookmarks.map((bookmark, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium" style={{ color: '#111827' }}>{bookmark.title}</h3>
                  <p className="text-sm" style={{ color: '#6b7280' }}>{bookmark.type}</p>
                </div>
                <span className="text-xs" style={{ color: '#9ca3af' }}>{bookmark.date}</span>
              </div>
              <button className="mt-3 text-blue-600 hover:text-blue-800 text-sm">
                Resume Learning →
              </button>
            </div>
          ))}
        </div>

        {/* Empty state for when there are no bookmarks */}
        {bookmarks.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">📚</span>
            </div>
            <h3 className="text-xl font-medium mb-2" style={{ color: '#111827' }}>No bookmarks yet</h3>
            <p style={{ color: '#6b7280' }}>Start learning and bookmark your favorite sessions!</p>
            <Link href="/companions">
              <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Browse Companions
              </button>
            </Link>
          </div>
        )}

        {/* Add new bookmark button */}
        <div className="mt-8 text-center">
          <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            + Add Bookmark
          </button>
        </div>
      </div>
    </div>
  )
}
