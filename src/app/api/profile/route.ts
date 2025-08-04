import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { getDb } from '../../../lib/db'

export async function PUT(request: Request) {
	try {
		const { id, name, email, phone, password } = await request.json()
		if (!id || !name || !email || !phone) {
			return NextResponse.json(
				{ error: 'All fields are required' },
				{ status: 400 }
			)
		}
		const db = await getDb()
		const existingUser = await (
			await db.prepare('SELECT * FROM users WHERE email = ? AND id != ?')
		).get(email, id)
		if (existingUser) {
			return NextResponse.json(
				{ error: 'Email is already in use' },
				{ status: 400 }
			)
		}
		if (password) {
			const hashedPassword = await bcrypt.hash(password, 10)
			;(
				await db.prepare(
					'UPDATE users SET name = ?, email = ?, phone = ?, password = ? WHERE id = ?'
				)
			).run(name, email, phone, hashedPassword, id)
		} else {
			;(
				await db.prepare(
					'UPDATE users SET name = ?, email = ?, phone = ? WHERE id = ?'
				)
			).run(name, email, phone, id)
		}
		return NextResponse.json({ message: 'Profile updated' })
	} catch (error) {
		return NextResponse.json({ error: 'Server error' }, { status: 500 })
	}
}
