import { NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import { getDb } from '../../../lib/db'

export async function POST(request: Request) {
	try {
		const { name, password } = await request.json()
		if (!name || !password) {
			return NextResponse.json(
				{ error: 'Name and password required' },
				{ status: 400 }
			)
		}

		const db = await getDb()
		const user = await db.get('SELECT * FROM users WHERE name = ?', [name])
		if (!user) {
			return NextResponse.json({ error: 'User not found' }, { status: 401 })
		}

		const isPasswordValid = await bcrypt.compare(password, user.password)
		if (!isPasswordValid) {
			return NextResponse.json({ error: 'Incorrect password' }, { status: 401 })
		}

		return NextResponse.json({
			message: 'Successful entry',
			user: {
				id: user.id,
				name: user.name,
				email: user.email,
				phone: user.phone,
			},
		})
	} catch (error) {
		console.error('Login error:', error)
		return NextResponse.json({ error: 'Server error' }, { status: 500 })
	}
}
