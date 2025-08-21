import Image from 'next/image'
import { Product } from '@prisma/client'

export function ProductCard({ product }: { product: Product }) {
	return (
		<div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
			{product.imageUrl ? (
				<div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-md bg-gray-50">
					<Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
				</div>
			) : null}
			<div className="mb-2 line-clamp-2 font-medium">{product.name}</div>
			<div className="mb-3 text-sm text-gray-600 line-clamp-2">{product.description}</div>
			<div className="flex items-center justify-between">
				<div className="text-lg font-semibold">{(product.price / 100).toFixed(2)} so'm</div>
				<button className="rounded-md bg-brand px-3 py-2 text-sm text-white hover:bg-brand-light">
					Sotib olish
				</button>
			</div>
		</div>
	)
}