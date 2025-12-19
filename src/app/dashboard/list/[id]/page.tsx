'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Input } from '@/components/Input'
import toast from 'react-hot-toast'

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
    claimerEmail: string | null
    message: string | null
  } | null
}

interface GiftList {
  id: string
  title: string
  description: string | null
  eventDate: string | null
  slug: string
  gifts: Gift[]
}

export default function ManageGiftListPage() {
  const params = useParams()
  const router = useRouter()
  const { status } = useSession()
  const listId = params.id as string

  const [giftList, setGiftList] = useState<GiftList | null>(null)
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newGift, setNewGift] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    url: '',
    priority: '0',
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      fetchGiftList()
    }
  }, [status, listId])

  const fetchGiftList = async () => {
    try {
      const response = await fetch(`/api/gift-lists/${listId}`)
      if (response.ok) {
        const data = await response.json()
        setGiftList(data)
      } else {
        toast.error('Gift list not found')
        router.push('/dashboard')
      }
    } catch (error) {
      toast.error('Failed to load gift list')
    } finally {
      setLoading(false)
    }
  }

  const addGift = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/gifts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newGift,
          price: newGift.price ? parseFloat(newGift.price) : null,
          priority: parseInt(newGift.priority),
          giftListId: listId,
        }),
      })

      if (!response.ok) throw new Error('Failed to add gift')

      toast.success('Gift added')
      setShowAddForm(false)
      setNewGift({ name: '', description: '', price: '', imageUrl: '', url: '', priority: '0' })
      fetchGiftList()
    } catch (error) {
      toast.error('Failed to add gift')
    }
  }

  const deleteGift = async (giftId: string) => {
    if (!confirm('Are you sure you want to delete this gift?')) return

    try {
      const response = await fetch(`/api/gifts/${giftId}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to delete gift')

      toast.success('Gift deleted')
      fetchGiftList()
    } catch (error) {
      toast.error('Failed to delete gift')
    }
  }

  const removeClaim = async (claimId: string) => {
    if (!confirm('Are you sure you want to remove this claim?')) return

    try {
      const response = await fetch(`/api/claims/${claimId}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Failed to remove claim')

      toast.success('Claim removed')
      fetchGiftList()
    } catch (error) {
      toast.error('Failed to remove claim')
    }
  }

  const copyShareLink = () => {
    if (!giftList) return
    const url = `${window.location.origin}/list/${giftList.slug}`
    navigator.clipboard.writeText(url)
    toast.success('Share link copied to clipboard')
  }

  if (loading || !giftList) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{giftList.title}</h1>
              {giftList.description && (
                <p className="text-gray-600 mt-1">{giftList.description}</p>
              )}
            </div>
            <div className="flex space-x-3">
              <Button variant="secondary" onClick={copyShareLink}>
                📋 Copy Share Link
              </Button>
              <Button onClick={() => router.push('/dashboard')}>
                ← Back to Dashboard
              </Button>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <Button onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? 'Cancel' : '+ Add Gift'}
          </Button>
        </div>

        {showAddForm && (
          <Card className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Add New Gift</h3>
            <form onSubmit={addGift} className="space-y-4">
              <Input
                label="Gift Name"
                value={newGift.name}
                onChange={(e) => setNewGift({ ...newGift, name: e.target.value })}
                required
                placeholder="e.g., Coffee Maker"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (optional)
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  value={newGift.description}
                  onChange={(e) => setNewGift({ ...newGift, description: e.target.value })}
                  placeholder="Any additional details..."
                />
              </div>
              <Input
                label="Price (optional)"
                type="number"
                step="0.01"
                value={newGift.price}
                onChange={(e) => setNewGift({ ...newGift, price: e.target.value })}
                placeholder="29.99"
              />
              <Input
                label="Product URL (optional)"
                type="url"
                value={newGift.url}
                onChange={(e) => setNewGift({ ...newGift, url: e.target.value })}
                placeholder="https://example.com/product"
              />
              <Input
                label="Image URL (optional)"
                type="url"
                value={newGift.imageUrl}
                onChange={(e) => setNewGift({ ...newGift, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority
                </label>
                <select
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newGift.priority}
                  onChange={(e) => setNewGift({ ...newGift, priority: e.target.value })}
                >
                  <option value="0">Normal</option>
                  <option value="1">⭐ High Priority</option>
                  <option value="2">❤️ Must Have</option>
                </select>
              </div>
              <Button type="submit">Add Gift</Button>
            </form>
          </Card>
        )}

        {giftList.gifts.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-6xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No gifts yet</h3>
            <p className="text-gray-600 mb-4">Add your first gift to get started</p>
            <Button onClick={() => setShowAddForm(true)}>Add Your First Gift</Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {giftList.gifts.map((gift) => (
              <Card key={gift.id}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{gift.name}</h3>
                      {gift.priority > 0 && (
                        <span className="text-sm px-2 py-1 bg-primary-100 text-primary-700 rounded">
                          {gift.priority === 1 ? '⭐ High' : '❤️ Must Have'}
                        </span>
                      )}
                      {gift.claim && (
                        <span className="text-sm px-2 py-1 bg-green-100 text-green-700 rounded">
                          ✓ Claimed
                        </span>
                      )}
                    </div>
                    {gift.description && (
                      <p className="text-gray-600 mb-2">{gift.description}</p>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      {gift.price && <span>${gift.price.toFixed(2)}</span>}
                      {gift.url && (
                        <a
                          href={gift.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-600 hover:text-primary-700"
                        >
                          View Product →
                        </a>
                      )}
                    </div>
                    {gift.claim && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg">
                        <p className="text-sm font-semibold text-gray-700">
                          Claimed by: {gift.claim.claimerName}
                        </p>
                        {gift.claim.claimerEmail && (
                          <p className="text-sm text-gray-600">Email: {gift.claim.claimerEmail}</p>
                        )}
                        {gift.claim.message && (
                          <p className="text-sm text-gray-600 mt-1">
                            Message: {gift.claim.message}
                          </p>
                        )}
                        <Button
                          size="sm"
                          variant="secondary"
                          className="mt-2"
                          onClick={() => removeClaim(gift.claim!.id)}
                        >
                          Remove Claim
                        </Button>
                      </div>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => deleteGift(gift.id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
