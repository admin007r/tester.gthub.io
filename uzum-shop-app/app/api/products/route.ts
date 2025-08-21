import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { requireAdmin } from '@/lib/auth'

const ProductSchema = z.object({
	name: z.string().min(1),
	description: z.string().optional(),
	price: z.number().int().nonnegative(),
	imageUrl: z.string().url().optional(),
	inStock: z.number().int().nonnegative().default(0),
})

export async function GET() {
	const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
	return NextResponse.json(products)
}

export async function POST(request: NextRequest) {
	requireAdmin(request)
	const body = await request.json()
	const parsed = ProductSchema.safeParse(body)
	if (!parsed.success) {
		return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
	}
	const product = await prisma.product.create({ data: parsed.data })
	return NextResponse.json(product, { status: 201 })
}