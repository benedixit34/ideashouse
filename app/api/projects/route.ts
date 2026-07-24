import { NextRequest, NextResponse } from 'next/server'

const projects = [
  {
    id: 1,
    title: 'Coca-Cola Summer Campaign',
    slug: 'coca-cola-summer-campaign',
    year: 2024,
    thumbnail: '/images/projects/project1.jpg',

    brand: {
      id: 1,
      name: 'Coca-Cola',
      slug: 'coca-cola',
    },

    service: {
      id: 1,
      name: 'Experiential Marketing',
      slug: 'experiential-marketing',
    },

    location: {
      id: 1,
      name: 'Lagos',
      slug: 'lagos',
    },
  },

  {
    id: 2,
    title: 'MTN Tech Festival',
    slug: 'mtn-tech-festival',
    year: 2023,
    thumbnail: '/images/projects/project2.jpg',

    brand: {
      id: 2,
      name: 'MTN',
      slug: 'mtn',
    },

    service: {
      id: 2,
      name: 'Event Management',
      slug: 'event-management',
    },

    location: {
      id: 2,
      name: 'Abuja',
      slug: 'abuja',
    },
  },

  {
    id: 3,
    title: 'Pepsi Music Tour',
    slug: 'pepsi-music-tour',
    year: 2024,
    thumbnail: '/images/projects/project3.jpg',

    brand: {
      id: 3,
      name: 'Pepsi',
      slug: 'pepsi',
    },

    service: {
      id: 1,
      name: 'Experiential Marketing',
      slug: 'experiential-marketing',
    },

    location: {
      id: 3,
      name: 'Port Harcourt',
      slug: 'port-harcourt',
    },
  },

  {
    id: 4,
    title: 'Guinness Black Experience',
    slug: 'guinness-black-experience',
    year: 2022,
    thumbnail: '/images/projects/project4.jpg',

    brand: {
      id: 4,
      name: 'Guinness',
      slug: 'guinness',
    },

    service: {
      id: 3,
      name: 'Brand Activation',
      slug: 'brand-activation',
    },

    location: {
      id: 1,
      name: 'Lagos',
      slug: 'lagos',
    },
  },
]

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams

  const brand = params.get('brand')
  const service = params.get('service')
  const location = params.get('location')
  const year = params.get('year')
  const page = Number(params.get('page') ?? 1)

  let filtered = [...projects]

  if (brand) {
    filtered = filtered.filter(
      (item) => item.brand.slug === brand
    )
  }

  if (service) {
    filtered = filtered.filter(
      (item) => item.service.slug === service
    )
  }

  if (location) {
    filtered = filtered.filter(
      (item) => item.location.slug === location
    )
  }

  if (year) {
    filtered = filtered.filter(
      (item) => item.year.toString() === year
    )
  }

  const perPage = 6
  const start = (page - 1) * perPage

  const paginated = filtered.slice(start, start + perPage)

  return NextResponse.json({
    success: true,
    data: {
      projects: {
        current_page: page,
        per_page: perPage,
        total: filtered.length,
        last_page: Math.ceil(filtered.length / perPage),
        data: paginated,
      },
    },
  })
}