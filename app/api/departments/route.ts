import { NextResponse } from 'next/server'

const departments = [
  {
    id: 1,
    name: 'Engineering',
    slug: 'engineering',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
  },
  {
    id: 2,
    name: 'Design',
    slug: 'design',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
  },
  {
    id: 3,
    name: 'Marketing',
    slug: 'marketing',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
  },
  {
    id: 4,
    name: 'Operations',
    slug: 'operations',
    created_at: '2026-01-01',
    updated_at: '2026-01-01',
  },
]

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      departments: {
        data: departments,
      },
    },
  })
}