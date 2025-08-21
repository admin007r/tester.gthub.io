import { prisma } from '@/lib/prisma'
import { ProductCard } from '@/components/ProductCard'

export default async function HomePage() {
	const products = await prisma.product.findMany({
		orderBy: { createdAt: 'desc' },
	})

	return (
		<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{products.map((p) => (
				<ProductCard key={p.id} product={p} />
			))}
		</div>
	)
}