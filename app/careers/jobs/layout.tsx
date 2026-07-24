import type { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
	title: 'Apply Now - Ideas House Africa',
	description: 'This is the official portal of Ideas House Africa.',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<Suspense>
			<div>{children}</div>
		</Suspense>
	)
}
