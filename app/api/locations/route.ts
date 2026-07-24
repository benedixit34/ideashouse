import { NextResponse } from 'next/server'

const locations = [
  {
    id: 1,
    name: 'Lagos',
    slug: 'lagos',
  },
  {
    id: 2,
    name: 'Abuja',
    slug: 'abuja',
  },
  {
    id: 3,
    name: 'Port Harcourt',
    slug: 'port-harcourt',
  },
  {
    id: 4,
    name: 'Ibadan',
    slug: 'ibadan',
  },
  {
    id: 5,
    name: 'Enugu',
    slug: 'enugu',
  },
  {
    id: 6,
    name: 'Kano',
    slug: 'kano',
  },
]

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      locations,
    },
  })
}