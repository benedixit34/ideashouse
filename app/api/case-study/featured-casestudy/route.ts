import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      caseStudy: [
        {
          id: 1,
          slug: 'nike-air-max-campaign',
          title: 'Nike Air Max Campaign',
          about:
            '<p>A 360° experiential campaign for Nike.</p>',
          page_bg: 'https://picsum.photos/700/900?random=1',
        },
        {
          id: 2,
          slug: 'gtbank-tech-expo',
          title: 'GTBank Tech Expo',
          about:
            '<p>Technology exhibition and innovation showcase.</p>',
          page_bg: 'https://picsum.photos/700/900?random=2',
        },
      ],
    },
  })
}