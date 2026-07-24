import { NextRequest, NextResponse } from 'next/server'

const careers = [
  {
    id: 1,
    title: 'Frontend Developer',
    location: {
      id: 1,
      name: 'Lagos',
      slug: 'lagos',
    },
    department: {
      id: 1,
      name: 'Engineering',
      slug: 'engineering',
    },
  },
  {
    id: 2,
    title: 'Backend Developer',
    location: {
      id: 2,
      name: 'Abuja',
      slug: 'abuja',
    },
    department: {
      id: 1,
      name: 'Engineering',
      slug: 'engineering',
    },
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    location: {
      id: 1,
      name: 'Lagos',
      slug: 'lagos',
    },
    department: {
      id: 2,
      name: 'Design',
      slug: 'design',
    },
  },
  {
    id: 4,
    title: 'Marketing Manager',
    location: {
      id: 3,
      name: 'Port Harcourt',
      slug: 'port-harcourt',
    },
    department: {
      id: 3,
      name: 'Marketing',
      slug: 'marketing',
    },
  },
]

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  const location = searchParams.get('location')
  const department = searchParams.get('department')

  let filtered = [...careers]

  if (location) {
    filtered = filtered.filter(
      (item) => item.location.slug === location
    )
  }

  if (department) {
    filtered = filtered.filter(
      (item) => item.department.slug === department
    )
  }

  return NextResponse.json({
    success: true,
    data: {
      job_openings: {
        data: filtered,
      },
    },
  })
}