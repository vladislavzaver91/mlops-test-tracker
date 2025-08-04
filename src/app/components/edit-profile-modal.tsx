'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { InputCustom } from './ui/input-custom'
import { ButtonCustom } from './ui/button-custom'

interface EditProfileModalProps {
	isOpen: boolean
	onClose: () => void
	user: { id: number; name: string; email: string; phone: string }
}

export const EditProfileModal = ({
	isOpen,
	onClose,
	user,
}: EditProfileModalProps) => {
	const [name, setName] = useState(user.name)
	const [email, setEmail] = useState(user.email)
	const [phone, setPhone] = useState(user.phone)

	const handleSave = async () => {
		try {
			const res = await fetch('/api/profile', {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id: user.id, name, email, phone }),
			})
			if (res.ok) {
				toast.success('Profile updated')
				localStorage.setItem(
					'user',
					JSON.stringify({ id: user.id, name, email, phone })
				)
				onClose()
			} else {
				const data = await res.json()
				toast.error(data.error || 'Error when updating profile')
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
					Change profile
				</h2>
				<InputCustom
					value={name}
					onChange={e => setName(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder='Name'
					className='mb-4'
				/>
				<InputCustom
					value={email}
					onChange={e => setEmail(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder='Email'
					className='mb-4'
				/>
				<InputCustom
					value={phone}
					onChange={e => setPhone(e.target.value)}
					onKeyDown={handleKeyDown}
					placeholder='Phone number'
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
