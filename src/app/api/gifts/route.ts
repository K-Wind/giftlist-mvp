import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const giftSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.number().optional(),
  imageUrl: z.string().optional(),
  url: z.string().optional(),
  priority: z.number().min(0).max(2).optional(),
  giftListId: z.string(),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const data = giftSchema.parse(body)

    const giftList = await prisma.giftList.findUnique({
      where: { id: data.giftListId }
    })

    if (!giftList) {
      return NextResponse.json(
        { error: 'Gift list not found' },
        { status: 404 }
      )
    }

    if (giftList.userId !== (session.user as any).id) {
      return NextResponse.json(
        { error: 'Forbidden' },
        { status: 403 }
      )
    }

    const gift = await prisma.gift.create({
      data
    })

    return NextResponse.json(gift, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
