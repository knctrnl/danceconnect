'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface User {
  id: string
  name: string
  email: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [favoriteSongs, setFavoriteSongs] = useState<any[]>([])

  useEffect(() => {
    // Check if user is logged in
    const currentUser = localStorage.getItem('danceconnect_current_user')
    if (currentUser) {
      setUser(JSON.parse(currentUser))
    } else {
      // Redirect to login if not authenticated
      window.location.href = '/login'
    }

    // Load favorite songs
    const favorites = JSON.parse(localStorage.getItem('danceconnect_favorites') || '[]')
    setFavoriteSongs(favorites)
  }, [])

  const handleSignOut = () => {
    localStorage.removeItem('danceconnect_current_user')
    window.location.href = '/'
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 mt-1">Manage your dance journey</p>
        </div>
        <button
          onClick={handleSignOut}
          className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-colors"
        >
          Sign Out
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Link
          href="/search"
          className="bg-white p-6 rounded-lg shadow-md border hover:shadow-lg transition-shadow"
        >
          <h3 className="text-xl font-semibold mb-2 text-gray-900">Find Songs</h3>
          <p className="text-gray-600">Discover AI-recommended songs for your favorite dance styles</p>
        </Link>

        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl font-semibold mb-2 text-gray-900">My Favorites</h3>
          <p className="text-gray-600 mb-4">
            {favoriteSongs.length} saved songs
          </p>
          <Link
            href="/favorites"
            className="text-purple-600 hover:text-purple-800 font-medium"
          >
            View all →
          </Link>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border">
          <h3 className="text-xl font-semibold mb-2 text-gray-900">Coming Soon</h3>
          <p className="text-gray-600">Partner matching, lesson scheduling, and studio management</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Phase 1 Complete! 🎉</h2>
        <p className="mb-4">
          You've got the core song search functionality with AI matching.
          Future phases will add partner connections, instructor tools, and more!
        </p>
        <div className="space-x-4">
          <Link
            href="/search"
            className="bg-white text-purple-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition-colors"
          >
            Try Song Search
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white text-white px-4 py-2 rounded font-semibold hover:bg-white hover:text-purple-600 transition-colors"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </div>
  )
}
