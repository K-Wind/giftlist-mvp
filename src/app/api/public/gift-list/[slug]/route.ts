import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const giftList = await prisma.giftList.findUnique({
      where: { slug: params.slug },
      include: {
        gifts: {
          include: {
            claim: {
              select: {
                id: true,
                claimerName: true,
                message: true,
                createdAt: true,
              }
            }
          },
          orderBy: {
            priority: 'desc'
          }
        },
        user: {
          select: {
            name: true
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
