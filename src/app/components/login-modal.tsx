'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { InputCustom } from './ui/input-custom'
import { ButtonCustom } from './ui/button-custom'

interface LoginModalProps {
	isOpen: boolean
	onClose: () => void
}

export const LoginModal = ({ isOpen, onClose }: LoginModalProps) => {
	const [name, setName] = useState('')
	const [password, setPassword] = useState('')

	const router = useRouter()

	const handleLogin = async () => {
		try {
			const response = await fetch('/api/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, password }),
			})
			const data = await response.json()
			if (response.ok) {
				toast.success('Successful entry!')
				localStorage.setItem('user', JSON.stringify(data.user))
				router.push('/dashboard')
			} else {
				toast.error(data.error || 'Login error')
			}
		} catch (error) {
			toast.error('Server error')
		}
	}

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleLogin()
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
					Log in
				</h2>
				<div className='space-y-4'>
					<InputCustom
						value={name}
						onChange={e => setName(e.target.value)}
						onKeyDown={handleKeyDown}
						placeholder='User name'
						icon='user'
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
						onClick={handleLogin}
						className='px-4 py-2 text-sm'
					>
						Sign in
					</ButtonCustom>
				</div>
			</div>
		</motion.div>
	)
}
