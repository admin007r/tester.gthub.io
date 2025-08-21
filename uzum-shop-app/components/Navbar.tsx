import Link from 'next/link'

export function Navbar() {
	return (
		<header className="w-full border-b border-gray-200 bg-brand text-white">
			<div className="container flex h-14 items-center justify-between">
				<Link href="/" className="font-semibold tracking-wide">Uzum Shop</Link>
				<nav className="flex items-center gap-4 text-sm">
					<Link href="/" className="hover:underline">Bosh sahifa</Link>
					<Link href="/admin" className="hover:underline">Admin</Link>
				</nav>
			</div>
		</header>
	)
}