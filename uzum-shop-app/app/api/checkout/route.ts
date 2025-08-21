import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

function md5(input: string) {
	return crypto.createHash('md5').update(input).digest('hex')
}

export async function POST(request: NextRequest) {
	const { productId, quantity = 1 } = await request.json()
	const product = await prisma.product.findUnique({ where: { id: productId } })
	if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 })
	if (product.inStock < quantity) return NextResponse.json({ error: 'Not enough stock' }, { status: 400 })

	const amount = product.price * quantity
	const order = await prisma.order.create({ data: { totalAmount: amount, items: { create: { productId, quantity, price: product.price } } } })
	await prisma.payment.create({ data: { orderId: order.id, provider: 'CLICK', amount } })

	const merchant_id = process.env.CLICK_MERCHANT_ID || ''
	const service_id = process.env.CLICK_SERVICE_ID || ''
	const merchant_user_id = process.env.CLICK_MERCHANT_USER_ID || ''
	const secret_key = process.env.CLICK_SECRET_KEY || ''
	const action = 0 // prepare
	const sign_time = new Date().toISOString()

	const sign_string = md5(`${order.id}${service_id}${secret_key}${order.id}${(amount / 100).toFixed(2)}${action}${sign_time}`)

	const return_url = `${process.env.APP_URL || 'http://localhost:3000'}/thank-you?orderId=${order.id}`

	return NextResponse.json({
		provider: 'CLICK',
		merchant_id,
		service_id,
		merchant_user_id,
		merchant_trans_id: order.id,
		amount: (amount / 100).toFixed(2),
		return_url,
		sign_time,
		sign_string,
	})
}