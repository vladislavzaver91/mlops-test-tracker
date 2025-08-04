import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { getDb } from '../../../lib/db'

export async function POST(request: Request) {
	try {
		const { name, email, phone, password } = await request.json()
		if (!name || !email || !phone || !password) {
			return NextResponse.json(
				{ error: 'All fields are required' },
				{ status: 400 }
			)
		}

		const db = await getDb()
		const existingUser = await db.get('SELECT * FROM users WHERE email = ?', [
			email,
		])
		if (existingUser) {
			return NextResponse.json(
				{ error: 'A user with this email address already exists' },
				{ status: 400 }
			)
		}

		const hashedPassword = await bcrypt.hash(password, 10)
		await db.run(
			'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
			[name, email, phone, hashedPassword]
		)

		return NextResponse.json({ message: 'Registration successful' })
	} catch (error) {
		console.error('Registration error:', error)
		return NextResponse.json({ error: 'Server error' }, { status: 500 })
	}
}
