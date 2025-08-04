'use client'

import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import {
	FiMenu,
	FiUpload,
	FiList,
	FiFilter,
	FiChevronLeft,
	FiChevronRight,
	FiSun,
	FiMoon,
	FiX,
} from 'react-icons/fi'
import { RiDashboardHorizontalFill } from 'react-icons/ri'
import { motion } from 'framer-motion'
import { useScreenResize } from '../../hooks/use-screen-resize'
import { NavItem, SectionType } from '../../types'

interface SidebarProps {
	onNavigate: (page: SectionType) => void
	isOpen: boolean
	setIsOpen: Dispatch<SetStateAction<boolean>>
	isDarkMode: boolean
	toggleTheme: () => void
}

export const Sidebar = ({
	onNavigate,
	isOpen,
	setIsOpen,
	isDarkMode,
	toggleTheme,
}: SidebarProps) => {
	const [isCollapsed, setIsCollapsed] = useState(false)
	const [showThemeButton, setShowThemeButton] = useState(false)

	const { isMobile, isDesktop } = useScreenResize()

	useEffect(() => {
		setIsOpen(isDesktop)
		setShowThemeButton(isMobile)
	}, [isDesktop, isMobile, setIsOpen])

	const navItems: NavItem[] = [
		{
			label: 'Upload',
			icon: <FiUpload className={isCollapsed ? 'mx-auto' : 'mr-5'} />,
			section: 'upload',
		},
		{
			label: 'Experiments',
			icon: <FiList className={isCollapsed ? 'mx-auto' : 'mr-5'} />,
			section: 'experiments',
		},
		{
			label: 'Filters',
			icon: <FiFilter className={isCollapsed ? 'mx-auto' : 'mr-5'} />,
			section: 'filters',
		},
	]

	const sidebarVariants = {
		open: {
			x: 0,
			width: isCollapsed ? 64 : 256,
			transition: { duration: 0.3 },
		},
		closed: {
			x: '-100%',
			width: isCollapsed ? 64 : 256,
			transition: { duration: 0.3 },
		},
	}

	return (
		<>
			<motion.button
				className='lg:hidden fixed top-4 left-4 z-20 p-2 bg-blue-500 text-white rounded-full'
				onClick={() => setIsOpen(!isOpen)}
				whileHover={{ scale: 1.1 }}
				whileTap={{ scale: 0.95 }}
			>
				<FiMenu size={24} />
			</motion.button>
			<motion.div
				className='sidebar fixed top-0 left-0 h-full bg-white dark:bg-gray-900 p-4 shadow-md lg:transform-none z-50'
				variants={sidebarVariants}
				animate={isOpen ? 'open' : 'closed'}
				initial={isDesktop ? 'open' : 'closed'}
			>
				<div className='flex justify-between items-center mb-4'>
					{!isCollapsed && (
						<RiDashboardHorizontalFill size={32} className='text-blue-500' />
					)}
					<motion.button
						onClick={() => setIsCollapsed(!isCollapsed)}
						className='flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.95 }}
					>
						{isCollapsed ? (
							<FiChevronRight size={24} />
						) : (
							<FiChevronLeft size={24} />
						)}
					</motion.button>
				</div>

				<nav className='mb-6'>
					<ul className='space-y-2 text-gray-700 dark:text-gray-200'>
						{navItems.map(({ label, icon, section }) => (
							<li key={section}>
								<motion.button
									onClick={() => onNavigate(section)}
									className='flex items-center w-full p-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 rounded'
									whileHover={{ scale: isCollapsed ? 1.1 : 1.05 }}
								>
									{icon}
									{!isCollapsed && label}
								</motion.button>
							</li>
						))}
					</ul>
				</nav>

				{showThemeButton && (
					<div className='flex flex-col items-center space-y-8'>
						<motion.button
							onClick={toggleTheme}
							className='flex items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-700 dark:text-gray-200'
							whileHover={{ scale: 1.1 }}
							whileTap={{ scale: 0.95 }}
						>
							{isDarkMode ? <FiSun size={24} /> : <FiMoon size={24} />}
						</motion.button>
						<motion.button
							onClick={() => setIsOpen(false)}
							className='flex items-center p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full text-gray-700 dark:text-gray-200'
							whileHover={{ scale: 1.1 }}
							whileTap={{ scale: 0.95 }}
						>
							<FiX size={24} />
						</motion.button>
					</div>
				)}
			</motion.div>
		</>
	)
}
