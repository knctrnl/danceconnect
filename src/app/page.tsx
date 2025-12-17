import Link from 'next/link'

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Dance<span className="text-purple-600">Connect</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Find the perfect songs for your ballroom dance styles with AI-powered matching.
          Connect with dance partners and manage your lessons all in one place.
        </p>
        <div className="space-x-4">
          <Link
            href="/search"
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Start Searching Songs
          </Link>
          <Link
            href="/login"
            className="bg-white hover:bg-gray-50 text-purple-600 px-8 py-3 rounded-lg font-semibold border border-purple-600 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-3 text-gray-900">AI Song Matching</h3>
          <p className="text-gray-600">
            Our AI analyzes tempo, rhythm, and musical characteristics to recommend
            the best songs for each ballroom dance style.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-3 text-gray-900">Partner Connections</h3>
          <p className="text-gray-600">
            Find dance partners locally or when traveling. Connect with dancers
            at your skill level and preferred styles.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-3 text-gray-900">Lesson Management</h3>
          <p className="text-gray-600">
            Studios and instructors can manage lessons, venues, and schedules.
            Students can book and track their progress.
          </p>
        </div>
      </div>
    </div>
  )
}
