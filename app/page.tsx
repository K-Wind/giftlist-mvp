import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          GiftList MVP
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          A guest-friendly gift claiming system for weddings, birthdays, and events.
        </p>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Test Giftlists</h2>
          <div className="space-y-4">
            <Link
              href="/giftlist/test-wedding"
              className="block p-4 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors"
            >
              <h3 className="text-xl font-semibold text-purple-900">
                Test Wedding Giftlist
              </h3>
              <p className="text-purple-700">
                Static URL for testing the semi-anonymous gifter experience
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
