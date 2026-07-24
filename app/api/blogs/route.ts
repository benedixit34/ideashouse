import { NextRequest, NextResponse } from 'next/server'
const blogs = [
  {
    id: 1,
    title: 'Getting Started with Next.js',
    slug: 'getting-started-nextjs',
    short_description:
      'Learn how to build modern full-stack applications using the Next.js App Router, layouts, route handlers, server components, and client components.',

    content: `
      <p>Next.js App Router provides a modern way of building React applications.</p>
      <p>You can colocate your API routes, layouts, loading states and pages.</p>
      <p>This article walks you through everything you need to know.</p>
    `,

    featured_image: '/images/blog-1.jpg',
    image: '/images/blog-1.jpg',

    author: {
      name: 'Benedict',
    },

    created_at: '2026-07-23',
    featured: true,
  },

  {
    id: 2,
    title: 'Understanding Redux Toolkit',
    slug: 'understanding-redux-toolkit',
    short_description:
      'Redux Toolkit simplifies Redux by reducing boilerplate while providing excellent defaults.',

    content: `
      <p>Redux Toolkit is the official way to write Redux applications.</p>
      <p>It provides createSlice, createAsyncThunk and configureStore.</p>
    `,

    featured_image: '/images/blog-2.jpg',
    image: '/images/blog-2.jpg',

    author: {
      name: 'Benedict',
    },

    created_at: '2026-07-20',
    featured: false,
  },

  {
    id: 3,
    title: 'Building REST APIs with Next.js',
    slug: 'building-rest-apis-nextjs',
    short_description:
      'Build REST APIs using Route Handlers inside the App Router.',

    content: `
      <p>Next.js makes creating APIs extremely simple.</p>
      <p>All you need is route.ts inside the app/api folder.</p>
    `,

    featured_image: '/images/blog-3.jpg',
    image: '/images/blog-3.jpg',

    author: {
      name: 'Benedict',
    },

    created_at: '2026-07-18',
    featured: true,
  },

  {
    id: 4,
    title: 'Deploying to Vercel',
    slug: 'deploying-to-vercel',
    short_description:
      'Deploy your Next.js application to Vercel with a single click.',

    content: `
      <p>Vercel offers seamless deployment for Next.js applications.</p>
    `,

    featured_image: '/images/blog-4.jpg',
    image: '/images/blog-4.jpg',

    author: {
      name: 'Benedict',
    },

    created_at: '2026-07-15',
    featured: false,
  },
]

export async function GET(request: NextRequest) {
  const page = Number(request.nextUrl.searchParams.get('page') || 1)

  const pageSize = 2
  const start = (page - 1) * pageSize
  const end = start + pageSize

  return NextResponse.json({
    success: true,
    data: {
      data: blogs.slice(start, end),
      currentPage: page,
      total: blogs.length,
      totalPages: Math.ceil(blogs.length / pageSize),
    },
  })
}