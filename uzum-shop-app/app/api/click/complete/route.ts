import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { prisma } from '@/lib/prisma'

function md5(input: string) {
	return crypto.createHash('md5').update(input).digest('hex')
}

async function parse(request: NextRequest) {
	const contentType = request.headers.get('content-type') || ''
	if (contentType.includes('application/x-www-form-urlencoded')) {
		const form = await request.formData()
		return Object.fromEntries(form.entries())
	}
	return await request.json().catch(() => ({}))
}

export async function POST(request: NextRequest) {
	const body = (await parse(request)) as any
	const {
		click_trans_id,
		service_id,
		merchant_trans_id,
		amount,
		action,
		sign_time,
		sign_string,
		merchant_confirm_id,
		status,
	} = body

	const secret_key = process.env.CLICK_SECRET_KEY || ''
	const expected = md5(`${click_trans_id}${service_id}${secret_key}${merchant_trans_id}${amount}${action}${sign_time}`)
	if (!secret_key || expected !== sign_string) {
		return NextResponse.json({ error: -1, error_note: 'SIGN CHECK FAILED' })
	}

	const order = await prisma.order.findUnique({ where: { id: String(merchant_trans_id) }, include: { payment: true } })
	if (!order) return NextResponse.json({ error: -5, error_note: 'ORDER NOT FOUND' })

	const isSuccess = String(status) === '2' || String(action) === '1'

	await prisma.payment.update({
		where: { orderId: order.id },
		data: {
			status: isSuccess ? 'SUCCESS' : 'FAILED',
			externalId: String(click_trans_id || merchant_confirm_id || ''),
		},
	})

	if (isSuccess) {
		await prisma.order.update({ where: { id: order.id }, data: { status: 'PAID' } })
	}

	return NextResponse.json({ error: 0, error_note: 'Success', merchant_trans_id, merchant_confirm_id })
}