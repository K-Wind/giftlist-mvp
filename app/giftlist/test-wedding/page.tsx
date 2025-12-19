"use client";

import { useState } from "react";
import { testWeddingGiftList, type Gift } from "./data";
import Link from "next/link";

export default function TestWeddingGiftList() {
  const [giftList, setGiftList] = useState(testWeddingGiftList);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [giftername, setGifterName] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleClaimGift = (gift: Gift) => {
    setSelectedGift(gift);
    setGifterName("");
    setShowSuccess(false);
  };

  const handleConfirmClaim = () => {
    if (!selectedGift || !giftername.trim()) return;

    const updatedGifts = giftList.gifts.map((g) =>
      g.id === selectedGift.id
        ? {
            ...g,
            claimed: true,
            claimedBy: giftername,
            claimedAt: new Date().toISOString(),
          }
        : g
    );

    setGiftList({ ...giftList, gifts: updatedGifts });
    setShowSuccess(true);

    setTimeout(() => {
      setSelectedGift(null);
      setGifterName("");
      setShowSuccess(false);
    }, 2000);
  };

  const handleCancelClaim = () => {
    setSelectedGift(null);
    setGifterName("");
    setShowSuccess(false);
  };

  const availableGifts = giftList.gifts.filter((g) => !g.claimed);
  const claimedGifts = giftList.gifts.filter((g) => g.claimed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-purple-600 hover:text-purple-800 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            {giftList.title}
          </h1>
          <p className="text-lg text-gray-600 mb-2">{giftList.description}</p>
          {giftList.eventDate && (
            <p className="text-gray-500">
              Event Date: {new Date(giftList.eventDate).toLocaleDateString()}
            </p>
          )}
          <p className="text-gray-500">
            Hosted by: {giftList.hosts.join(" & ")}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-2xl font-bold text-purple-600">
              {availableGifts.length}
            </p>
            <p className="text-gray-600">Available Gifts</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-2xl font-bold text-green-600">
              {claimedGifts.length}
            </p>
            <p className="text-gray-600">Claimed Gifts</p>
          </div>
        </div>

        {/* Available Gifts */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Available Gifts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableGifts.map((gift) => (
              <div
                key={gift.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {gift.imageUrl && (
                  <img
                    src={gift.imageUrl}
                    alt={gift.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {gift.title}
                  </h3>
                  <p className="text-gray-600 mb-3 text-sm">
                    {gift.description}
                  </p>
                  {gift.price && (
                    <p className="text-lg font-bold text-purple-600 mb-3">
                      ${gift.price}
                    </p>
                  )}
                  <button
                    onClick={() => handleClaimGift(gift)}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition-colors"
                  >
                    Claim This Gift
                  </button>
                  {gift.url && (
                    <a
                      href={gift.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center text-purple-600 hover:text-purple-800 text-sm mt-2"
                    >
                      View Product →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
          {availableGifts.length === 0 && (
            <p className="text-center text-gray-500 py-8">
              All gifts have been claimed! Thank you for your generosity.
            </p>
          )}
        </div>

        {/* Claimed Gifts */}
        {claimedGifts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Claimed Gifts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {claimedGifts.map((gift) => (
                <div
                  key={gift.id}
                  className="bg-white rounded-lg shadow overflow-hidden opacity-75"
                >
                  {gift.imageUrl && (
                    <img
                      src={gift.imageUrl}
                      alt={gift.title}
                      className="w-full h-48 object-cover grayscale"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                      {gift.title}
                    </h3>
                    <p className="text-gray-600 mb-2 text-sm">
                      {gift.description}
                    </p>
                    <div className="bg-green-100 text-green-800 rounded px-3 py-2 text-sm">
                      ✓ Claimed by {gift.claimedBy}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Claim Modal */}
        {selectedGift && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6">
              {showSuccess ? (
                <div className="text-center">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-2xl font-bold text-green-600 mb-2">
                    Gift Claimed!
                  </h3>
                  <p className="text-gray-600">
                    Thank you for your generosity!
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Claim Gift
                  </h3>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800">
                      {selectedGift.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {selectedGift.description}
                    </p>
                    {selectedGift.price && (
                      <p className="text-lg font-bold text-purple-600 mt-2">
                        ${selectedGift.price}
                      </p>
                    )}
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name (optional - can be anonymous)
                    </label>
                    <input
                      type="text"
                      value={giftername}
                      onChange={(e) => setGifterName(e.target.value)}
                      placeholder="e.g., Anonymous Friend, Aunt Mary, etc."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Leave blank to remain anonymous
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleCancelClaim}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmClaim}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition-colors"
                    >
                      Confirm Claim
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
