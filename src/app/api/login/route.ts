import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { getDb } from '../../../lib/db'

export async function POST(request: Request) {
	try {
		const { name, password } = await request.json()
		if (!name || !password) {
			return NextResponse.json(
				{ error: 'Имя и пароль обязательны' },
				{ status: 400 }
			)
		}

		const db = await getDb()
		const user = await db.get('SELECT * FROM users WHERE name = ?', [name])
		if (!user) {
			return NextResponse.json(
				{ error: 'Пользователь не найден' },
				{ status: 401 }
			)
		}

		const isPasswordValid = await bcrypt.compare(password, user.password)
		if (!isPasswordValid) {
			return NextResponse.json({ error: 'Неверный пароль' }, { status: 401 })
		}

		return NextResponse.json({
			message: 'Успешный вход',
			user: {
				id: user.id,
				name: user.name,
				email: user.email,
				phone: user.phone,
			},
		})
	} catch (error) {
		console.error('Login error:', error)
		return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 })
	}
}
