import { NextRequest } from 'next/server'

export function isAdminRequest(request: NextRequest): boolean {
	const headerKey = request.headers.get('x-admin-key') || ''
	const envKey = process.env.ADMIN_KEY || ''
	return Boolean(envKey) && headerKey === envKey
}

export function requireAdmin(request: NextRequest) {
	if (!isAdminRequest(request)) {
		throw new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })
	}
}