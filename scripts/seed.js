const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const user = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      password: 'hashed_password',
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
    },
  })

  console.log('✅ User created:', user.id)

  // Create demo tenant
  const tenant = await prisma.tenant.create({
    data: {
      name: 'Look Young Laser & Surgery Centre',
      subdomain: 'look-young',
      status: 'ACTIVE',
      ownerId: user.id,
      themeConfig: {
        primaryColor: '#2563eb',
        secondaryColor: '#1e40af',
        accentColor: '#0ea5e9',
        typography: {
          headingFont: 'Inter',
          bodyFont: 'Inter',
          baseSize: 16,
        },
        spacing: {
          padding: 16,
          margin: 16,
          borderRadius: 8,
        },
      },
    },
  })

  console.log('✅ Tenant created:', tenant.id)

  // Store tenant ID for easy reference
  if (typeof window === 'undefined') {
    // Server-side
    console.log('Demo Tenant ID:', tenant.id)
  } else {
    // Client-side
    localStorage.setItem('tenantId', tenant.id)
  }

  // Create demo page with sections
  const page = await prisma.funnelPage.create({
    data: {
      tenantId: tenant.id,
      title: 'Cosmetic Surgery Landing Page',
      slug: '/look-young',
      description: 'Professional marketing funnel for aesthetic services',
      published: true,
      seoConfig: {
        metaTitle: 'Look Young - Premium Cosmetic Surgery',
        metaDescription: 'Experience world-class cosmetic surgery with expert surgeons',
        keywords: ['cosmetic surgery', 'laser treatment', 'aesthetic medicine'],
        openGraphImage: 'https://images.unsplash.com/photo-1576091160550-112173e7f9db?w=1200&h=630',
      },
      sections: [
        {
          id: '1',
          type: 'hero',
          order: 0,
          visible: true,
          title: 'Hero Section',
          styling: {
            backgroundColor: '#0f172a',
            minHeight: 600,
            padding: 48,
          },
          content: {
            textBlocks: [
              {
                id: 'h1-1',
                text: 'Discover Your Best Self',
                tag: 'h1',
                alignment: 'center',
                color: '#ffffff',
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.2,
              },
              {
                id: 'p-1',
                text: 'Premium cosmetic surgery with board-certified surgeons',
                tag: 'p',
                alignment: 'center',
                color: '#e2e8f0',
                fontSize: 20,
                fontWeight: 400,
                lineHeight: 1.6,
              },
            ],
            buttonBlocks: [
              {
                id: 'btn-1',
                label: 'Schedule Consultation',
                variant: 'solid',
                actionType: 'anchor-scroll',
                actionValue: 'lead-form',
                color: '#0ea5e9',
              },
            ],
            mediaBlocks: [
              {
                id: 'img-1',
                url: 'https://images.unsplash.com/photo-1576091160550-112173e7f9db?w=1200&h=600',
                type: 'image',
                alt: 'Modern surgical facility',
                width: 1200,
                height: 600,
              },
            ],
          },
        },
        {
          id: '2',
          type: 'features-grid',
          order: 1,
          visible: true,
          title: 'Why Choose Us',
          styling: {
            backgroundColor: '#ffffff',
            minHeight: 400,
            padding: 48,
          },
          content: {
            gridItems: [
              {
                id: 'f1',
                icon: 'Award',
                title: 'Award-Winning Surgeons',
                description: '20+ years of combined experience',
              },
              {
                id: 'f2',
                icon: 'Shield',
                title: 'Safety First',
                description: 'State-of-the-art sterile facilities',
              },
              {
                id: 'f3',
                icon: 'Heart',
                title: 'Patient Care',
                description: '24/7 post-operative support',
              },
            ],
          },
        },
        {
          id: '3',
          type: 'testimonial-slider',
          order: 2,
          visible: true,
          title: 'Patient Testimonials',
          styling: {
            backgroundColor: '#f1f5f9',
            minHeight: 400,
            padding: 48,
          },
          content: {
            testimonials: [
              {
                id: 't1',
                name: 'Sarah Johnson',
                role: 'Patient',
                content: 'Life-changing experience. The entire team was professional and caring.',
                rating: 5,
              },
              {
                id: 't2',
                name: 'Michael Chen',
                role: 'Patient',
                content: 'Exceeded all my expectations. Highly recommend!',
                rating: 5,
              },
            ],
          },
        },
        {
          id: '4',
          type: 'faq-accordion',
          order: 3,
          visible: true,
          title: 'Frequently Asked Questions',
          styling: {
            backgroundColor: '#ffffff',
            minHeight: 400,
            padding: 48,
          },
          content: {
            faqItems: [
              {
                id: 'faq1',
                question: 'What is the recovery time?',
                answer: 'Recovery time varies by procedure, typically 1-2 weeks for most treatments.',
                expanded: false,
              },
              {
                id: 'faq2',
                question: 'Are results permanent?',
                answer: 'Yes, results are generally permanent, though aging naturally continues.',
                expanded: false,
              },
            ],
          },
        },
        {
          id: '5',
          type: 'lead-capture-form',
          order: 4,
          visible: true,
          title: 'Book Your Consultation',
          styling: {
            backgroundColor: '#0f172a',
            minHeight: 500,
            padding: 48,
          },
          content: {
            textBlocks: [
              {
                id: 'h2-form',
                text: 'Schedule Your Free Consultation Today',
                tag: 'h2',
                alignment: 'center',
                color: '#ffffff',
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1.2,
              },
            ],
          },
        },
      ],
    },
  })

  console.log('✅ Page created:', page.id)
  console.log('\n📊 Demo Data Created:')
  console.log('   User ID:', user.id)
  console.log('   Tenant ID:', tenant.id)
  console.log('   Page ID:', page.id)
  console.log('   Page URL: /page/look-young')
  console.log('   Admin URL: /admin/pages/' + page.id)

  console.log('\n✅ Seeding complete!')
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
