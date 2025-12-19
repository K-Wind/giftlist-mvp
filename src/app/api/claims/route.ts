import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const claimSchema = z.object({
  giftId: z.string(),
  claimerName: z.string().min(1),
  claimerEmail: z.string().email().optional(),
  message: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { giftId, claimerName, claimerEmail, message } = claimSchema.parse(body)

    const gift = await prisma.gift.findUnique({
      where: { id: giftId },
      include: { claim: true }
    })

    if (!gift) {
      return NextResponse.json(
        { error: 'Gift not found' },
        { status: 404 }
      )
    }

    if (gift.claim) {
      return NextResponse.json(
        { error: 'Gift already claimed' },
        { status: 400 }
      )
    }

    const claim = await prisma.claim.create({
      data: {
        giftId,
        claimerName,
        claimerEmail,
        message,
      }
    })

    return NextResponse.json(claim, { status: 201 })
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
