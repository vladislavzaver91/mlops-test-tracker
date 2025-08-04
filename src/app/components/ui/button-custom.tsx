'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonCustomProps {
	variant?: 'primary' | 'secondary' | 'danger'
	disabled?: boolean
	onClick?: () => void
	children: ReactNode
	className?: string
}

export const ButtonCustom = ({
	variant = 'primary',
	disabled,
	onClick,
	children,
	className,
}: ButtonCustomProps) => {
	const baseStyles =
		'px-4 py-2 h-11 rounded-lg flex items-center justify-center font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer'
	const variantStyles = {
		primary: 'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500',
		secondary:
			'bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-500',
		danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
	}
	const disabledStyles = 'opacity-50 cursor-not-allowed'

	return (
		<motion.button
			className={`${baseStyles} ${variantStyles[variant]} ${
				disabled ? disabledStyles : ''
			} ${className}`}
			onClick={onClick}
			disabled={disabled}
		>
			{children}
		</motion.button>
	)
}
