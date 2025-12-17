'use client'

import { useState, useEffect } from 'react'
import { getRecommendedSongs, DANCE_STYLES, Song } from '@/lib/musicbrainz'
import Link from 'next/link'

export default function SearchPage() {
  const [selectedStyle, setSelectedStyle] = useState<string>('')
  const [songs, setSongs] = useState<Song[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const handleStyleSelect = async (style: string) => {
    setSelectedStyle(style)
    setLoading(true)
    setError('')
    setSongs([])

    try {
      const recommendedSongs = await getRecommendedSongs(style)
      setSongs(recommendedSongs)
    } catch (err) {
      setError('Failed to load songs. Please try again.')
      console.error('Error loading songs:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link
          href="/"
          className="text-purple-600 hover:text-purple-800 font-semibold mb-4 inline-block"
        >
          ← Back to Home
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Find Songs for Your Dance Style
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Select a ballroom dance style and get AI-powered song recommendations
          based on tempo and musical characteristics.
        </p>
      </div>

      {/* Dance Style Selector */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Choose a Dance Style</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(DANCE_STYLES).map(([key, style]) => (
            <button
              key={key}
              onClick={() => handleStyleSelect(key)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedStyle === key
                  ? 'border-purple-500 bg-purple-50 text-purple-700'
                  : 'border-gray-200 hover:border-purple-300 text-gray-700 hover:bg-purple-25'
              }`}
            >
              <h3 className="font-semibold text-lg mb-1">{style.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{style.description}</p>
              <p className="text-xs text-gray-500">
                Tempo: {style.tempoRange[0]}-{style.tempoRange[1]} BPM
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Results Section */}
      {selectedStyle && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Recommended Songs for {DANCE_STYLES[selectedStyle]?.name}
          </h2>

          {loading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
              <p className="mt-2 text-gray-600">Finding perfect songs...</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {!loading && songs.length > 0 && (
            <div className="grid gap-4">
              {songs.map((song) => (
                <div key={song.id} className="bg-white p-4 rounded-lg shadow-md border">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-gray-900 mb-1">
                        {song.title}
                      </h3>
                      <p className="text-gray-600 mb-1">by {song.artist}</p>
                      {song.album && (
                        <p className="text-sm text-gray-500 mb-1">
                          Album: {song.album}
                        </p>
                      )}
                      {song.genres && song.genres.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {song.genres.slice(0, 3).map((genre) => (
                            <span
                              key={genre}
                              className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full"
                            >
                              {genre}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="text-right ml-4">
                      {song.tempo && (
                        <div className="text-sm text-gray-500">
                          <span className="font-medium">{song.tempo} BPM</span>
                        </div>
                      )}
                      <button className="mt-2 px-3 py-1 bg-purple-600 text-white text-sm rounded hover:bg-purple-700 transition-colors">
                        Add to Playlist
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && songs.length === 0 && !error && selectedStyle && (
            <div className="text-center py-8 text-gray-500">
              <p>No songs found for this dance style. Try selecting a different style.</p>
            </div>
          )}
        </div>
      )}

      {/* Info Section */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">How It Works</h3>
        <p className="text-gray-600 text-sm">
          Our AI analyzes thousands of songs to match them with ballroom dance styles based on tempo,
          rhythm, and musical characteristics. Each dance style has an optimal tempo range that creates
          the perfect dancing experience.
        </p>
      </div>
    </div>
  )
}
