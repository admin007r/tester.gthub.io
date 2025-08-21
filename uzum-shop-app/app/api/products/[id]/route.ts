import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { requireAdmin } from '@/lib/auth'

const UpdateSchema = z.object({
	name: z.string().min(1).optional(),
	description: z.string().nullable().optional(),
	price: z.number().int().nonnegative().optional(),
	imageUrl: z.string().url().nullable().optional(),
	inStock: z.number().int().nonnegative().optional(),
})

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
	const product = await prisma.product.findUnique({ where: { id: params.id } })
	if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
	return NextResponse.json(product)
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
	requireAdmin(request)
	const body = await request.json()
	const parsed = UpdateSchema.safeParse(body)
	if (!parsed.success) {
		return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
	}
	try {
		const product = await prisma.product.update({ where: { id: params.id }, data: parsed.data })
		return NextResponse.json(product)
	} catch (e) {
		return NextResponse.json({ error: 'Not found' }, { status: 404 })
	}
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
	requireAdmin(request)
	try {
		await prisma.product.delete({ where: { id: params.id } })
		return NextResponse.json({ ok: true })
	} catch (e) {
		return NextResponse.json({ error: 'Not found' }, { status: 404 })
	}
}