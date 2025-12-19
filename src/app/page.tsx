import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary-600">GiftList</h1>
            <div className="space-x-4">
              <Link
                href="/login"
                className="text-gray-600 hover:text-gray-900"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6 text-gray-900">
            The Simplest Way to Share Your Gift List
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Create gift lists for weddings, birthdays, and events.
            Your guests can claim gifts without creating an account.
          </p>
          <div className="space-x-4">
            <Link
              href="/register"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700"
            >
              Create Your List
            </Link>
            <Link
              href="/demo"
              className="inline-block bg-gray-200 text-gray-900 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-300"
            >
              View Demo
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-xl font-semibold mb-2">Easy to Create</h3>
              <p className="text-gray-600">
                Add gifts with names, descriptions, and links in minutes.
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-semibold mb-2">Guest Friendly</h3>
              <p className="text-gray-600">
                Guests can claim gifts without creating an account.
              </p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-xl font-semibold mb-2">Simple Sharing</h3>
              <p className="text-gray-600">
                Share your list with a single link. No complicated setup.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600">
          <p>© 2024 GiftList MVP. Made with ❤️ for event organizers.</p>
        </div>
      </footer>
    </div>
  )
}
