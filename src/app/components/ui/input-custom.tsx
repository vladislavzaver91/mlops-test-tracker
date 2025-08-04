'use client'

import { ChangeEvent } from 'react'
import { FiUser, FiLock, FiMail, FiPhone } from 'react-icons/fi'
import { motion } from 'framer-motion'

interface InputCustomProps {
	type?: string
	value: string
	onChange: (e: ChangeEvent<HTMLInputElement>) => void
	onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
	placeholder?: string
	className?: string
	icon?: 'user' | 'password' | 'email' | 'phone'
}

export const InputCustom = ({
	type = 'text',
	value,
	onChange,
	onKeyDown,
	placeholder,
	className = '',
	icon,
}: InputCustomProps) => {
	const getIcon = () => {
		switch (icon) {
			case 'user':
				return (
					<FiUser className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
				)
			case 'password':
				return (
					<FiLock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
				)
			case 'email':
				return (
					<FiMail className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
				)
			case 'phone':
				return (
					<FiPhone className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
				)
			default:
				return null
		}
	}

	return (
		<motion.div
			className='relative'
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.3 }}
		>
			{getIcon()}
			<input
				type={type}
				value={value}
				onChange={onChange}
				onKeyDown={onKeyDown}
				placeholder={placeholder}
				className={`block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 ${
					icon ? 'pl-10' : 'pl-4'
				} pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 ${className}`}
			/>
		</motion.div>
	)
}
