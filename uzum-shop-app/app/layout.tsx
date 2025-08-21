import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'
import { Navbar } from '@/components/Navbar'

export const metadata: Metadata = {
	title: 'Uzum Shop',
	description: 'Minimal shop inspired by Uzum Market',
}

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="uz">
			<body className="min-h-screen bg-white text-gray-900">
				<Navbar />
				<main className="container py-8">{children}</main>
			</body>
		</html>
	)
}