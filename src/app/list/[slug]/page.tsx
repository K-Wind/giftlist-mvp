'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import toast from 'react-hot-toast'
import { formatDate, formatPrice } from '@/lib/utils'

interface Gift {
  id: string
  name: string
  description: string | null
  price: number | null
  imageUrl: string | null
  url: string | null
  priority: number
  claim: {
    id: string
    claimerName: string
    message: string | null
    createdAt: string
  } | null
}

interface GiftList {
  id: string
  title: string
  description: string | null
  eventDate: string | null
  gifts: Gift[]
  user: {
    name: string
  }
}

export default function PublicGiftListPage() {
  const params = useParams()
  const slug = params.slug as string
  const [giftList, setGiftList] = useState<GiftList | null>(null)
  const [loading, setLoading] = useState(true)
  const [claimingGift, setClaimingGift] = useState<string | null>(null)
  const [claimForm, setClaimForm] = useState({
    claimerName: '',
    claimerEmail: '',
    message: '',
  })

  useEffect(() => {
    fetchGiftList()
  }, [slug])

  const fetchGiftList = async () => {
    try {
      const response = await fetch(`/api/public/gift-list/${slug}`)
      if (response.ok) {
        const data = await response.json()
        setGiftList(data)
      } else {
        toast.error('Gift list not found')
      }
    } catch (error) {
      toast.error('Failed to load gift list')
    } finally {
      setLoading(false)
    }
  }

  const handleClaim = async (giftId: string) => {
    if (!claimForm.claimerName) {
      toast.error('Please enter your name')
      return
    }

    try {
      const response = await fetch('/api/claims', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          giftId,
          ...claimForm,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to claim gift')
      }

      toast.success('Gift claimed successfully!')
      setClaimingGift(null)
      setClaimForm({ claimerName: '', claimerEmail: '', message: '' })
      fetchGiftList()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to claim gift')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!giftList) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <h2 className="text-2xl font-bold mb-2">Gift List Not Found</h2>
          <p className="text-gray-600">This gift list doesn't exist or has been removed.</p>
        </Card>
      </div>
    )
  }

  const priorityLabels = ['', '⭐ High Priority', '❤️ Must Have']

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">{giftList.title}</h1>
          {giftList.description && (
            <p className="text-lg text-primary-100 mb-2">{giftList.description}</p>
          )}
          <p className="text-primary-200">Created by {giftList.user.name}</p>
          {giftList.eventDate && (
            <p className="text-primary-200 mt-1">Event: {formatDate(giftList.eventDate)}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {giftList.gifts.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-6xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No gifts yet</h3>
            <p className="text-gray-600">Check back later for gift ideas!</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftList.gifts.map((gift) => (
              <Card key={gift.id} className={gift.claim ? 'opacity-60' : ''}>
                {gift.imageUrl && (
                  <img
                    src={gift.imageUrl}
                    alt={gift.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}
                {gift.priority > 0 && (
                  <div className="text-sm font-semibold text-primary-600 mb-2">
                    {priorityLabels[gift.priority]}
                  </div>
                )}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{gift.name}</h3>
                {gift.description && (
                  <p className="text-gray-600 text-sm mb-3">{gift.description}</p>
                )}
                {gift.price && (
                  <p className="text-lg font-semibold text-gray-900 mb-3">
                    {formatPrice(gift.price)}
                  </p>
                )}
                {gift.url && (
                  <a
                    href={gift.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 text-sm mb-4 block"
                  >
                    View Product →
                  </a>
                )}

                {gift.claim ? (
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-gray-700">
                      ✓ Claimed by {gift.claim.claimerName}
                    </p>
                    {gift.claim.message && (
                      <p className="text-sm text-gray-600 mt-1">{gift.claim.message}</p>
                    )}
                  </div>
                ) : claimingGift === gift.id ? (
                  <div className="space-y-3">
                    <Input
                      placeholder="Your name"
                      value={claimForm.claimerName}
                      onChange={(e) =>
                        setClaimForm({ ...claimForm, claimerName: e.target.value })
                      }
                      required
                    />
                    <Input
                      type="email"
                      placeholder="Your email (optional)"
                      value={claimForm.claimerEmail}
                      onChange={(e) =>
                        setClaimForm({ ...claimForm, claimerEmail: e.target.value })
                      }
                    />
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      placeholder="Add a message (optional)"
                      rows={2}
                      value={claimForm.message}
                      onChange={(e) =>
                        setClaimForm({ ...claimForm, message: e.target.value })
                      }
                    />
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => handleClaim(gift.id)}
                      >
                        Confirm
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setClaimingGift(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => setClaimingGift(gift.id)}
                  >
                    Claim This Gift
                  </Button>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
