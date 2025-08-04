'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { InputCustom } from './ui/input-custom'
import { ButtonCustom } from './ui/button-custom'

interface ChangePasswordModalProps {
	isOpen: boolean
	onClose: () => void
	user: { id: number; name: string; email: string; phone: string }
}

export const ChangePasswordModal = ({
	isOpen,
	onClose,
	user,
}: ChangePasswordModalProps) => {
	const [password, setPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')

	const handleSave = async () => {
		if (password !== confirmPassword) {
			toast.error('The passwords don`t match')
			return
		}
		try {
			const res = await fetch('/api/profile', {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					id: user.id,
					name: user.name,
					email: user.email,
					phone: user.phone,
					password,
				}),
			})
			if (res.ok) {
				toast.success('Password changed')
				onClose()
			} else {
				const data = await res.json()
				toast.error(data.error || 'Error when changing the password')
			}
		} catch (error) {
			toast.error('Server error')
		}
	}

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleSave()
		}
	}

	if (!isOpen) return null

	return (
		<motion.div
			className='fixed inset-0 flex items-center justify-center z-50'
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
		>
			<div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-md'>
				<h2 className='text-2xl font-bold mb-4 text-center text-blue-600'>
					Change password
				</h2>
				<InputCustom
					type='password'
					value={password}
					onChange={e => setPassword(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder='New password'
					className='mb-4'
				/>
				<InputCustom
					type='password'
					value={confirmPassword}
					onChange={e => setConfirmPassword(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder='Confirm password'
					className='mb-4'
				/>
				<div className='flex justify-end space-x-2'>
					<ButtonCustom variant='secondary' onClick={onClose}>
						Cancel
					</ButtonCustom>
					<ButtonCustom variant='primary' onClick={handleSave}>
						Save
					</ButtonCustom>
				</div>
			</div>
		</motion.div>
	)
}
