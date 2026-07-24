import { NextResponse } from 'next/server'

const brands = [
  {
    id: 1,
    name: 'MTN',
    slug: 'mtn',
    brand_image: '/images/brands/mtn.png',
    description:
      'Africa’s largest telecommunications company.',
  },
  {
    id: 2,
    name: 'Coca-Cola',
    slug: 'coca-cola',
    brand_image: '/images/brands/coca-cola.png',
    description:
      'Refreshing the world with iconic beverages.',
  },
  {
    id: 3,
    name: 'Pepsi',
    slug: 'pepsi',
    brand_image: '/images/brands/pepsi.png',
    description:
      'A global food and beverage leader.',
  },
  {
    id: 4,
    name: 'Guinness',
    slug: 'guinness',
    brand_image: '/images/brands/guinness.png',
    description:
      'Premium beverage experiences across Africa.',
  },
  {
    id: 5,
    name: 'Nestlé',
    slug: 'nestle',
    brand_image: '/images/brands/nestle.png',
    description:
      'Good food, good life.',
  },
  {
    id: 6,
    name: 'Samsung',
    slug: 'samsung',
    brand_image: '/images/brands/samsung.png',
    description:
      'Innovative consumer electronics.',
  },
]

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      brands,
    },
  })
}