import { NextResponse } from 'next/server'
import { getDb } from '../../../lib/db'

export async function DELETE(request: Request) {
	try {
		const { id } = await request.json()
		if (!id) {
			return NextResponse.json(
				{ error: 'ID пользователя обязателен' },
				{ status: 400 }
			)
		}
		const db = await getDb()
		await (await db.prepare('DELETE FROM users WHERE id = ?')).run(id)
		return NextResponse.json({ message: 'Аккаунт удалён' })
	} catch (error) {
		return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 })
	}
}
