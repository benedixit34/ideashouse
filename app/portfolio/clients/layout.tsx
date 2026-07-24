import type { Metadata } from 'next'
// import "../../../app/globals.css";

export const metadata: Metadata = {
	title: 'Clients - Ideas House Africa',
	description: 'This is the official portal of Ideas House Africa.',
}

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return <div>{children}</div>
}
