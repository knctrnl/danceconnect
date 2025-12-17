// MusicBrainz API integration for song data
const MUSICBRAINZ_API_BASE = 'https://musicbrainz.org/ws/2'
const ACOUSTICBRAINZ_API_BASE = 'https://acousticbrainz.org/api/v1'

export interface Song {
  id: string
  title: string
  artist: string
  album?: string
  releaseDate?: string
  genres?: string[]
  tempo?: number | null
  danceStyle?: string
}

export interface DanceStyle {
  name: string
  tempoRange: [number, number] // [min, max] BPM
  description: string
}

// Standard ballroom dance styles with their tempo ranges
export const DANCE_STYLES: Record<string, DanceStyle> = {
  waltz: {
    name: 'Waltz',
    tempoRange: [84, 90],
    description: 'Graceful 3/4 time dance'
  },
  foxtrot: {
    name: 'Foxtrot',
    tempoRange: [112, 120],
    description: 'Smooth and flowing 4/4 dance'
  },
  tango: {
    name: 'Tango',
    tempoRange: [120, 132],
    description: 'Passionate and dramatic dance'
  },
  quickstep: {
    name: 'Quickstep',
    tempoRange: [192, 208],
    description: 'Fast and energetic dance'
  },
  vienneseWaltz: {
    name: 'Viennese Waltz',
    tempoRange: [168, 180],
    description: 'Fast rotating waltz'
  },
  samba: {
    name: 'Samba',
    tempoRange: [96, 104],
    description: 'Rhythmic Latin dance'
  },
  chaChaCha: {
    name: 'Cha Cha Cha',
    tempoRange: [112, 128],
    description: 'Fun and flirtatious Latin dance'
  },
  rumba: {
    name: 'Rumba',
    tempoRange: [96, 104],
    description: 'Romantic and sensual dance'
  },
  pasoDoble: {
    name: 'Paso Doble',
    tempoRange: [112, 120],
    description: 'Dramatic Spanish-style dance'
  },
  jive: {
    name: 'Jive',
    tempoRange: [152, 176],
    description: 'Energetic swing dance'
  }
}

// Search for songs using MusicBrainz
export async function searchSongs(query: string, limit: number = 20): Promise<Song[]> {
  try {
    const response = await fetch(
      `${MUSICBRAINZ_API_BASE}/recording?query=${encodeURIComponent(query)}&limit=${limit}&fmt=json`
    )

    if (!response.ok) {
      throw new Error(`MusicBrainz API error: ${response.status}`)
    }

    const data = await response.json()
    return data.recordings.map((recording: any) => ({
      id: recording.id,
      title: recording.title,
      artist: recording['artist-credit']?.[0]?.name || 'Unknown Artist',
      album: recording.releases?.[0]?.title,
      releaseDate: recording.releases?.[0]?.date,
      genres: recording.genres?.map((g: any) => g.name) || []
    }))
  } catch (error) {
    console.error('Error searching songs:', error)
    return []
  }
}

// Get tempo data from AcousticBrainz
export async function getSongTempo(songId: string): Promise<number | null> {
  try {
    const response = await fetch(`${ACOUSTICBRAINZ_API_BASE}/${songId}/low-level`)

    if (!response.ok) {
      return null
    }

    const data = await response.json()
    const tempo = data?.rhythm?.bpm
    return typeof tempo === 'number' ? tempo : null
  } catch (error) {
    console.error('Error getting tempo data:', error)
    return null
  }
}

// AI-powered song matching based on tempo and dance style
export async function matchSongsToDanceStyle(danceStyle: string): Promise<Song[]> {
  const style = DANCE_STYLES[danceStyle.toLowerCase()]
  if (!style) {
    return []
  }

  const [minTempo, maxTempo] = style.tempoRange

  // For now, search for popular songs and filter by tempo
  // In a real implementation, you'd have a database of songs with tempo data
  const popularSongs = await searchSongs('ballroom dance music', 50)

  // Get tempo data for each song (this would be cached in production)
  const songsWithTempo = await Promise.all(
    popularSongs.map(async (song) => ({
      ...song,
      tempo: await getSongTempo(song.id),
      danceStyle: style.name
    }))
  )

  // Filter songs that match the tempo range
  return songsWithTempo
    .filter(song => song.tempo && song.tempo >= minTempo && song.tempo <= maxTempo)
    .slice(0, 10) // Return top 10 matches
}

// Get recommended songs for a dance style (fallback to sample data if API fails)
export async function getRecommendedSongs(danceStyle: string): Promise<Song[]> {
  try {
    const matchedSongs = await matchSongsToDanceStyle(danceStyle)
    if (matchedSongs.length > 0) {
      return matchedSongs
    }
  } catch (error) {
    console.error('Error matching songs:', error)
  }

  // Fallback to sample data
  return getSampleSongs(danceStyle)
}

// Sample songs for each dance style (fallback data)
function getSampleSongs(danceStyle: string): Song[] {
  const samples: Record<string, Song[]> = {
    waltz: [
      { id: '1', title: 'The Blue Danube', artist: 'Johann Strauss II', tempo: 88, danceStyle: 'Waltz' },
      { id: '2', title: 'Waltz of the Flowers', artist: 'Pyotr Ilyich Tchaikovsky', tempo: 86, danceStyle: 'Waltz' },
      { id: '3', title: 'Moon River', artist: 'Henry Mancini', tempo: 85, danceStyle: 'Waltz' }
    ],
    foxtrot: [
      { id: '4', title: 'Singin\' in the Rain', artist: 'Gene Kelly', tempo: 116, danceStyle: 'Foxtrot' },
      { id: '5', title: 'Fly Me to the Moon', artist: 'Frank Sinatra', tempo: 118, danceStyle: 'Foxtrot' },
      { id: '6', title: 'What a Wonderful World', artist: 'Louis Armstrong', tempo: 114, danceStyle: 'Foxtrot' }
    ],
    tango: [
      { id: '7', title: 'La Cumparsita', artist: 'Gerardo Matos Rodríguez', tempo: 124, danceStyle: 'Tango' },
      { id: '8', title: 'Por una Cabeza', artist: 'Carlos Gardel', tempo: 128, danceStyle: 'Tango' },
      { id: '9', title: 'Libertango', artist: 'Astor Piazzolla', tempo: 122, danceStyle: 'Tango' }
    ],
    quickstep: [
      { id: '10', title: 'Puttin\' on the Ritz', artist: 'Irving Berlin', tempo: 200, danceStyle: 'Quickstep' },
      { id: '11', title: 'Sing, Sing, Sing', artist: 'Benny Goodman', tempo: 196, danceStyle: 'Quickstep' },
      { id: '12', title: 'It Don\'t Mean a Thing', artist: 'Duke Ellington', tempo: 204, danceStyle: 'Quickstep' }
    ]
  }

  return samples[danceStyle.toLowerCase()] || []
}
