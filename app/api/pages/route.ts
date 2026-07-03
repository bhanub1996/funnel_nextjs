import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/pages - List pages or get by slug/id
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const pageId = searchParams.get('id')
    const slug = searchParams.get('slug')
    const tenantId = searchParams.get('tenantId')

    if (pageId) {
      const page = await prisma.funnelPage.findUnique({
        where: { id: pageId },
      })
      return NextResponse.json(page)
    }

    if (slug) {
      const page = await prisma.funnelPage.findFirst({
        where: { slug, published: true },
      })
      if (!page) {
        return NextResponse.json({ error: 'Page not found' }, { status: 404 })
      }
      return NextResponse.json(page)
    }

    if (tenantId) {
      const pages = await prisma.funnelPage.findMany({
        where: { tenantId },
        orderBy: { updatedAt: 'desc' },
      })
      return NextResponse.json({ pages })
    }

    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
  } catch (error) {
    console.error('GET /api/pages error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// POST /api/pages - Create page
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { tenantId, title, slug, sections } = body

    if (!tenantId || !title || !slug) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const page = await prisma.funnelPage.create({
      data: {
        tenantId,
        title,
        slug: slug.startsWith('/') ? slug : `/${slug}`,
        sections: sections || [],
      },
    })

    return NextResponse.json(page, { status: 201 })
  } catch (error) {
    console.error('POST /api/pages error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PUT /api/pages/[id] - Update page
export async function PUT(request: NextRequest) {
  try {
    const { pathname } = new URL(request.url)
    const pageId = pathname.split('/').pop()

    if (!pageId) {
      return NextResponse.json({ error: 'Missing page ID' }, { status: 400 })
    }

    const body = await request.json()
    const { title, description, slug, sections, published } = body

    const page = await prisma.funnelPage.update({
      where: { id: pageId },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(slug && { slug }),
        ...(sections && { sections }),
        ...(published !== undefined && { published }),
      },
    })

    return NextResponse.json(page)
  } catch (error) {
    console.error('PUT /api/pages error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// DELETE /api/pages/[id] - Delete page
export async function DELETE(request: NextRequest) {
  try {
    const { pathname } = new URL(request.url)
    const pageId = pathname.split('/').pop()

    if (!pageId) {
      return NextResponse.json({ error: 'Missing page ID' }, { status: 400 })
    }

    await prisma.funnelPage.delete({
      where: { id: pageId },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('DELETE /api/pages error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
