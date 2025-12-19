import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const giftListSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  eventDate: z.string().optional(),
})

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const giftList = await prisma.giftList.findUnique({
      where: { id: params.id },
      include: {
        gifts: {
          include: {
            claim: true
          },
          orderBy: {
            priority: 'desc'
          }
        }
      }
    })

    if (!giftList) {
      return NextResponse.json(
        { error: 'Gift list not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(giftList)
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const giftList = await prisma.giftList.findUnique({
      where: { id: params.id }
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

    const body = await request.json()
    const data = giftListSchema.parse(body)

    const updatedGiftList = await prisma.giftList.update({
      where: { id: params.id },
      data: {
        ...data,
        eventDate: data.eventDate ? new Date(data.eventDate) : undefined,
      }
    })

    return NextResponse.json(updatedGiftList)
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const giftList = await prisma.giftList.findUnique({
      where: { id: params.id }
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

    await prisma.giftList.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
