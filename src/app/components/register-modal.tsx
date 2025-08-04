'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { InputCustom } from './ui/input-custom'
import { ButtonCustom } from './ui/button-custom'
import { toast } from 'react-toastify'

interface RegisterModalProps {
	isOpen: boolean
	onClose: () => void
}

export const RegisterModal = ({ isOpen, onClose }: RegisterModalProps) => {
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [phone, setPhone] = useState('')
	const [password, setPassword] = useState('')

	const handleRegister = async () => {
		try {
			const res = await fetch('/api/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, phone, password }),
			})
			const data = await res.json()
			if (res.ok) {
				toast.success('Registration successful! Please login.')
				onClose()
			} else {
				toast.error(data.error || 'Registration error')
			}
		} catch (error) {
			toast.error('Server error')
		}
	}

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleRegister()
		}
	}

	if (!isOpen) return null

	return (
		<motion.div
			className='fixed inset-0 flex items-center justify-center z-50 p-4'
			initial={{ opacity: 0, scale: 0.95 }}
			animate={{ opacity: 1, scale: 1 }}
			exit={{ opacity: 0, scale: 0.95 }}
			transition={{ duration: 0.3 }}
		>
			<div className='bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-200 dark:border-gray-700'>
				<h2 className='text-2xl font-bold text-blue-600 mb-6 text-center'>
					Registration
				</h2>
				<div className='space-y-4'>
					<InputCustom
						value={name}
						onChange={e => setName(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder='Name'
						icon='user'
						className='mb-4'
					/>
					<InputCustom
						value={email}
						onChange={e => setEmail(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder='Email'
						icon='email'
						className='mb-4'
					/>
					<InputCustom
						value={phone}
						onChange={e => setPhone(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder='Phone number'
						icon='phone'
						className='mb-4'
					/>
					<InputCustom
						type='password'
						value={password}
						onChange={e => setPassword(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder='Password'
						icon='password'
						className='mb-4'
					/>
				</div>
				<div className='flex justify-end space-x-3 mt-6'>
					<ButtonCustom
						variant='secondary'
						onClick={onClose}
						className='px-4 py-2 text-sm'
					>
						Cancel
					</ButtonCustom>
					<ButtonCustom
						variant='primary'
						onClick={handleRegister}
						className='px-4 py-2 text-sm'
					>
						Sign up
					</ButtonCustom>
				</div>
			</div>
		</motion.div>
	)
}
