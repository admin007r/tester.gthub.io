import { prisma } from '@/lib/prisma'
import AdminProducts from '@/components/admin/AdminProducts'

export default async function AdminPage() {
	const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
	return <AdminProducts initialProducts={products} />
}