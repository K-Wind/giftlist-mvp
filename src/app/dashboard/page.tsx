'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Input } from '@/components/Input'
import toast from 'react-hot-toast'
import { formatDate } from '@/lib/utils'

interface GiftList {
  id: string
  title: string
  description: string | null
  eventDate: string | null
  slug: string
  createdAt: string
  _count: {
    gifts: number
  }
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [giftLists, setGiftLists] = useState<GiftList[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newList, setNewList] = useState({
    title: '',
    description: '',
    eventDate: '',
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    } else if (status === 'authenticated') {
      fetchGiftLists()
    }
  }, [status, router])

  const fetchGiftLists = async () => {
    try {
      const response = await fetch('/api/gift-lists')
      if (response.ok) {
        const data = await response.json()
        setGiftLists(data)
      }
    } catch (error) {
      toast.error('Failed to load gift lists')
    } finally {
      setLoading(false)
    }
  }

  const createGiftList = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/gift-lists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newList),
      })

      if (!response.ok) throw new Error('Failed to create list')

      const data = await response.json()
      toast.success('Gift list created')
      setGiftLists([data, ...giftLists])
      setShowCreateForm(false)
      setNewList({ title: '', description: '', eventDate: '' })
    } catch (error) {
      toast.error('Failed to create gift list')
    }
  }

  const copyLink = (slug: string) => {
    const url = `${window.location.origin}/list/${slug}`
    navigator.clipboard.writeText(url)
    toast.success('Link copied to clipboard')
  }

  if (status === 'loading' || loading) {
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
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Gift Lists</h1>
            <p className="text-gray-600 mt-1">Create and manage your event gift lists</p>
          </div>
          <Button onClick={() => setShowCreateForm(!showCreateForm)}>
            {showCreateForm ? 'Cancel' : 'Create New List'}
          </Button>
        </div>

        {showCreateForm && (
          <Card className="mb-8">
            <h3 className="text-xl font-semibold mb-4">Create New Gift List</h3>
            <form onSubmit={createGiftList} className="space-y-4">
              <Input
                label="Title"
                value={newList.title}
                onChange={(e) => setNewList({ ...newList, title: e.target.value })}
                required
                placeholder="Sarah's Wedding Registry"
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (optional)
                </label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows={3}
                  value={newList.description}
                  onChange={(e) => setNewList({ ...newList, description: e.target.value })}
                  placeholder="A collection of gifts we'd love for our special day"
                />
              </div>
              <Input
                label="Event Date (optional)"
                type="date"
                value={newList.eventDate}
                onChange={(e) => setNewList({ ...newList, eventDate: e.target.value })}
              />
              <Button type="submit">Create Gift List</Button>
            </form>
          </Card>
        )}

        {giftLists.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-6xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No gift lists yet</h3>
            <p className="text-gray-600 mb-4">Create your first gift list to get started</p>
            <Button onClick={() => setShowCreateForm(true)}>Create Your First List</Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {giftLists.map((list) => (
              <Card key={list.id} className="hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{list.title}</h3>
                {list.description && (
                  <p className="text-gray-600 text-sm mb-3">{list.description}</p>
                )}
                {list.eventDate && (
                  <p className="text-sm text-gray-500 mb-3">
                    📅 {formatDate(list.eventDate)}
                  </p>
                )}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">
                    {list._count.gifts} {list._count.gifts === 1 ? 'gift' : 'gifts'}
                  </span>
                </div>
                <div className="space-y-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => router.push(`/dashboard/list/${list.id}`)}
                  >
                    Manage Gifts
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    onClick={() => copyLink(list.slug)}
                  >
                    Copy Share Link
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
