import { NextResponse } from 'next/server'

const services = [
  {
    id: 1,
    name: 'Web Development',
    slug: 'web-development',
    description: 'Modern, responsive websites and web applications.',
    icon: '/icons/web.svg',
  },
  {
    id: 2,
    name: 'Mobile App Development',
    slug: 'mobile-app-development',
    description: 'Cross-platform mobile applications for iOS and Android.',
    icon: '/icons/mobile.svg',
  },
  {
    id: 3,
    name: 'UI/UX Design',
    slug: 'ui-ux-design',
    description: 'User-centered interface and experience design.',
    icon: '/icons/design.svg',
  },
  {
    id: 4,
    name: 'Brand Identity',
    slug: 'brand-identity',
    description: 'Logos, brand guidelines, and visual identity systems.',
    icon: '/icons/branding.svg',
  },
  {
    id: 5,
    name: 'Digital Marketing',
    slug: 'digital-marketing',
    description: 'SEO, social media, and online marketing strategies.',
    icon: '/icons/marketing.svg',
  },
]

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      services,
    },
  })
}