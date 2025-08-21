"use client"

import { useEffect, useMemo, useState } from 'react'
import { Product } from '@prisma/client'

type Props = { initialProducts: Product[] }

export default function AdminProducts({ initialProducts }: Props) {
	const [products, setProducts] = useState<Product[]>(initialProducts)
	const [form, setForm] = useState({ name: '', description: '', price: '', imageUrl: '', inStock: '' })
	const adminKey = useMemo(() => (typeof window !== 'undefined' ? localStorage.getItem('ADMIN_KEY') || '' : ''), [])

	useEffect(() => {
		// no-op, initial products passed from server
	}, [])

	async function createProduct() {
		const res = await fetch('/api/products', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
			body: JSON.stringify({
				name: form.name,
				description: form.description || undefined,
				price: Math.round(parseFloat(form.price || '0')),
				imageUrl: form.imageUrl || undefined,
				inStock: parseInt(form.inStock || '0', 10),
			}),
		})
		if (res.ok) {
			const created = (await res.json()) as Product
			setProducts((prev) => [created, ...prev])
			setForm({ name: '', description: '', price: '', imageUrl: '', inStock: '' })
		} else {
			alert('Create failed')
		}
	}

	async function updateProduct(id: string, patch: Partial<Product>) {
		const res = await fetch(`/api/products/${id}`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
			body: JSON.stringify(patch),
		})
		if (res.ok) {
			const updated = (await res.json()) as Product
			setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)))
		}
	}

	async function deleteProduct(id: string) {
		if (!confirm('Haqiqatdan ham o\'chirmoqchimisiz?')) return
		const res = await fetch(`/api/products/${id}`, { method: 'DELETE', headers: { 'x-admin-key': adminKey } })
		if (res.ok) setProducts((prev) => prev.filter((p) => p.id !== id))
	}

	return (
		<div className="space-y-8">
			<section>
				<h1 className="mb-4 text-xl font-semibold">Mahsulot qo'shish</h1>
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<input className="rounded border p-2" placeholder="Nomi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
					<input className="rounded border p-2" placeholder="Narx (tiyin)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
					<input className="rounded border p-2" placeholder="Rasm URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
					<input className="rounded border p-2" placeholder="Soni" value={form.inStock} onChange={(e) => setForm({ ...form, inStock: e.target.value })} />
					<textarea className="rounded border p-2 sm:col-span-2" placeholder="Tavsif" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
				</div>
				<div className="mt-3">
					<button onClick={createProduct} className="rounded bg-brand px-4 py-2 text-white hover:bg-brand-light">Saqlash</button>
				</div>
			</section>

			<section>
				<h2 className="mb-4 text-lg font-semibold">Mahsulotlar</h2>
				<div className="grid grid-cols-1 gap-4">
					{products.map((p) => (
						<div key={p.id} className="rounded border p-3">
							<div className="flex flex-wrap items-center justify-between gap-3">
								<div className="font-medium">{p.name}</div>
								<div className="text-sm text-gray-600">{(p.price / 100).toFixed(2)} so'm</div>
								<div className="text-sm">Soni: {p.inStock}</div>
								<div className="flex items-center gap-2">
									<button onClick={() => updateProduct(p.id, { inStock: p.inStock + 1 })} className="rounded bg-gray-100 px-2 py-1">+1</button>
									<button onClick={() => updateProduct(p.id, { inStock: Math.max(0, p.inStock - 1) })} className="rounded bg-gray-100 px-2 py-1">-1</button>
									<button onClick={() => deleteProduct(p.id)} className="rounded bg-red-600 px-2 py-1 text-white">O'chirish</button>
								</div>
							</div>
						</div>
					))}
				</div>
			</section>

			<section className="rounded border p-3">
				<h3 className="mb-2 font-semibold">Admin kalitini saqlash</h3>
				<p className="mb-2 text-sm text-gray-600">Har bir CRUD so'rovga x-admin-key header yuboriladi.</p>
				<input
					className="w-full rounded border p-2"
					placeholder="ADMIN_KEY"
					defaultValue={adminKey}
					onBlur={(e) => localStorage.setItem('ADMIN_KEY', e.target.value)}
				/>
			</section>
		</div>
	)
}