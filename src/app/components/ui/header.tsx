'use client'

import { FiSun, FiMoon } from 'react-icons/fi'
import { motion } from 'framer-motion'
import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { UserMenu } from '../user-menu'
import { EditProfileModal } from '../edit-profile-modal'
import { ChangePasswordModal } from '../change-password-modal'
import { useScreenResize } from '../../hooks/use-screen-resize'

interface HeaderProps {
	title: string
	isDarkMode: boolean
	toggleTheme: () => void
	isEditProfileOpen: boolean
	setIsEditProfileOpen: Dispatch<SetStateAction<boolean>>
	isChangePasswordOpen: boolean
	setIsChangePasswordOpen: Dispatch<SetStateAction<boolean>>
}

export const Header = ({
	title,
	isDarkMode,
	toggleTheme,
	isEditProfileOpen,
	setIsEditProfileOpen,
	isChangePasswordOpen,
	setIsChangePasswordOpen,
}: HeaderProps) => {
	const [user, setUser] = useState<{
		id: number
		name: string
		email: string
		phone: string
	}>({
		id: 0,
		name: '',
		email: '',
		phone: '',
	})

	const { isMobile } = useScreenResize()

	useEffect(() => {
		if (typeof window !== 'undefined') {
			const storedUser = localStorage.getItem('user')
			setUser(storedUser ? JSON.parse(storedUser) : {})
		}
	}, [])

	return (
		<>
			<motion.header
				className='bg-white p-4 shadow-md flex justify-between items-center'
				initial={{ y: -20, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.5 }}
			>
				<h2 className='text-lg md:text-2xl font-bold max-lg:ml-14 text-blue-600'>
					{title}
				</h2>
				<div className='flex items-center space-x-4'>
					{!isMobile && (
						<motion.button
							onClick={toggleTheme}
							className='p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
							whileHover={{ scale: 1.1 }}
							whileTap={{ scale: 0.95 }}
						>
							{isDarkMode ? <FiSun size={24} /> : <FiMoon size={24} />}
						</motion.button>
					)}

					<UserMenu
						user={user}
						onEditProfile={() => setIsEditProfileOpen(true)}
						onChangePassword={() => setIsChangePasswordOpen(true)}
					/>
				</div>
			</motion.header>
			<EditProfileModal
				isOpen={isEditProfileOpen}
				onClose={() => setIsEditProfileOpen(false)}
				user={user}
			/>
			<ChangePasswordModal
				isOpen={isChangePasswordOpen}
				onClose={() => setIsChangePasswordOpen(false)}
				user={user}
			/>
		</>
	)
}
