import { NextResponse } from 'next/server'

const awards = [
  {
    id: 1,
    name: 'Awwwards Honorable Mention',
    issuer: 'Awwwards',
    image: 'https://placehold.co/600x400?text=Awwwards',
  },
  {
    id: 2,
    name: 'CSS Design Awards',
    issuer: 'CSSDA',
    image: 'https://placehold.co/600x400?text=CSSDA',
  },
  {
    id: 3,
    name: 'FWA Site of the Day',
    issuer: 'FWA',
    image: 'https://placehold.co/600x400?text=FWA',
  },
  {
    id: 4,
    name: 'Best UI Design',
    issuer: 'Dribbble',
    image: 'https://placehold.co/600x400?text=Dribbble',
  },
  {
    id: 5,
    name: 'Innovation Award',
    issuer: 'Behance',
    image: 'https://placehold.co/600x400?text=Behance',
  },
  {
    id: 6,
    name: 'Developer Excellence',
    issuer: 'GitHub',
    image: 'https://placehold.co/600x400?text=GitHub',
  },
  {
    id: 7,
    name: 'Top Digital Agency',
    issuer: 'Clutch',
    image: 'https://placehold.co/600x400?text=Clutch',
  },
  {
    id: 8,
    name: 'Creative Excellence',
    issuer: 'The Webby Awards',
    image: 'https://placehold.co/600x400?text=Webby',
  }
]

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      awards,
    },
  })
}