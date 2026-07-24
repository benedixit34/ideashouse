import { NextRequest, NextResponse } from 'next/server'

const caseStudies = [
  {
    id: 1,
    slug: 'nike-air-max',
    name: 'Nike Air Max Launch',
    about:
      '<p>A 360° experiential campaign introducing the latest Air Max collection across Nigeria.</p>',
    page_bg: 'https://picsum.photos/700/900?random=11',
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    location: 'Lagos',
    service: 'Brand Activation',
    year: 2025,
    brand: {
      id: 1,
      name: 'Nike',
      slug: 'nike',
    },
  },
  {
    id: 2,
    slug: 'coca-cola-festival',
    name: 'Coca-Cola Festival',
    about:
      '<p>A nationwide music and lifestyle festival designed to engage young audiences.</p>',
    page_bg: 'https://picsum.photos/700/900?random=12',
    video_url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
    location: 'Abuja',
    service: 'Event',
    year: 2024,
    brand: {
      id: 2,
      name: 'Coca-Cola',
      slug: 'coca-cola',
    },
  },
  {
    id: 3,
    slug: 'gtbank-tech-expo',
    name: 'GTBank Tech Expo',
    about:
      '<p>An immersive technology experience showcasing innovation and startups.</p>',
    page_bg: 'https://picsum.photos/700/900?random=13',
    video_url: 'https://www.youtube.com/embed/tgbNymZ7vqY',
    location: 'Port Harcourt',
    service: 'Technology',
    year: 2023,
    brand: {
      id: 3,
      name: 'GTBank',
      slug: 'gtbank',
    },
  },
  {
    id: 4,
    slug: 'spotify-campus-tour',
    name: 'Spotify Campus Tour',
    about:
      '<p>A campus activation connecting emerging artists with students.</p>',
    page_bg: 'https://picsum.photos/700/900?random=14',
    video_url: '',
    location: 'Ibadan',
    service: 'Activation',
    year: 2025,
    brand: {
      id: 4,
      name: 'Spotify',
      slug: 'spotify',
    },
  },
]

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams

  let filtered = [...caseStudies]

  const location = params.get('location')
  const brand = params.get('brand')
  const service = params.get('service')
  const year = params.get('year')

  if (location) {
    filtered = filtered.filter((c) => c.location === location)
  }

  if (brand) {
    filtered = filtered.filter((c) => c.brand.slug === brand)
  }

  if (service) {
    filtered = filtered.filter((c) => c.service === service)
  }

  if (year) {
    filtered = filtered.filter((c) => c.year === Number(year))
  }

  return NextResponse.json({
    success: true,
    data: {
      caseStudy: {
        data: filtered,
      },
    },
  })
}