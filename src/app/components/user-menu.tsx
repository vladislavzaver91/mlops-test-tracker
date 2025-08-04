'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { FiLock, FiLogOut, FiTrash2, FiUser } from 'react-icons/fi'

interface UserMenuProps {
	user: { id: number; name: string; email: string; phone: string }
	onEditProfile: () => void
	onChangePassword: () => void
}

export const UserMenu = ({
	user,
	onEditProfile,
	onChangePassword,
}: UserMenuProps) => {
	const [isOpen, setIsOpen] = useState(false)

	const menuRef = useRef<HTMLDivElement>(null)
	const buttonRef = useRef<HTMLDivElement>(null)

	const router = useRouter()

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				isOpen &&
				menuRef.current &&
				!menuRef.current.contains(event.target as Node) &&
				buttonRef.current &&
				!buttonRef.current.contains(event.target as Node)
			) {
				setIsOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [isOpen])

	const handleLogout = () => {
		localStorage.removeItem('user')
		router.push('/')
		toast.success('You`ve logged out of your account')
	}

	const handleDeleteAccount = async () => {
		try {
			const res = await fetch('/api/delete-account', {
				method: 'DELETE',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ id: user.id }),
			})
			if (res.ok) {
				localStorage.removeItem('user')
				router.push('/')
				toast.success('Account deleted')
			} else {
				toast.error('Error when deleting an account')
			}
		} catch (error) {
			toast.error('Server error')
		}
	}

	return (
		<div className='relative'>
			<motion.div
				ref={buttonRef}
				className='w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center cursor-pointer shadow-md'
				onClick={() => setIsOpen(!isOpen)}
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.95 }}
			>
				{user.name.charAt(0).toUpperCase()}
			</motion.div>
			{isOpen && (
				<motion.div
					ref={menuRef}
					className='absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg z-50 border border-gray-200 dark:border-gray-700'
					initial={{ opacity: 0, y: -10 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: -10 }}
				>
					<div className='px-4 py-2 text-sm text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700'>
						{user.name} ({user.email})
					</div>
					<button
						className='w-full text-left px-4 py-2 flex items-center text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer'
						onClick={onEditProfile}
					>
						<FiUser className='mr-2' />
						Change profile
					</button>
					<button
						className='w-full text-left px-4 py-2 flex items-center text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer'
						onClick={onChangePassword}
					>
						<FiLock className='mr-2' />
						Change password
					</button>
					<button
						className='w-full text-left px-4 py-2 flex items-center text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer'
						onClick={handleLogout}
					>
						<FiLogOut className='mr-2' />
						Log out
					</button>
					<button
						className='w-full text-left px-4 py-2 flex items-center text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 cursor-pointer'
						onClick={handleDeleteAccount}
					>
						<FiTrash2 className='mr-2' />
						Delete profile
					</button>
				</motion.div>
			)}
		</div>
	)
}
