import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// POST /api/leads - Capture lead
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tenantId, pageId, name, email, phone, preferredDate, additionalData, source } = body

    if (!tenantId || !name || !email) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const lead = await prisma.lead.create({
      data: {
        tenantId,
        pageId: pageId || undefined,
        name,
        email,
        phone: phone || undefined,
        preferredDate: preferredDate ? new Date(preferredDate) : undefined,
        additionalData: additionalData || {},
        source: source || 'web-form',
      },
    })

    // Log event
    await prisma.eventLog.create({
      data: {
        tenantId,
        eventType: 'LEAD_CAPTURED',
        eventData: { leadId: lead.id, email: lead.email },
      },
    })

    return NextResponse.json(
      { id: lead.id, message: 'Lead captured successfully' },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/leads error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// GET /api/leads - List leads
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const tenantId = searchParams.get('tenantId')
    const pageId = searchParams.get('pageId')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    if (!tenantId) {
      return NextResponse.json({ error: 'Missing tenantId' }, { status: 400 })
    }

    const leads = await prisma.lead.findMany({
      where: {
        tenantId,
        ...(pageId && { pageId }),
      },
      take: limit,
      skip: offset,
      orderBy: { createdAt: 'desc' },
    })

    const total = await prisma.lead.count({
      where: { tenantId, ...(pageId && { pageId }) },
    })

    return NextResponse.json({ leads, total, limit, offset })
  } catch (error) {
    console.error('GET /api/leads error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
