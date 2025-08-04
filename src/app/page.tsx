'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ButtonCustom } from './components/ui/button-custom'
import { LoginModal } from './components/login-modal'
import { RegisterModal } from './components/register-modal'

export default function HomePage() {
	const [isLoginOpen, setIsLoginOpen] = useState(false)
	const [isRegisterOpen, setIsRegisterOpen] = useState(false)

	return (
		<div className='min-h-screen bg-gradient-to-br from-blue-500 to-indigo-600 flex flex-col justify-center items-center relative'>
			<motion.div
				className='absolute inset-0 bg-opacity-50 backdrop-blur-md z-40'
				initial={{ opacity: 0 }}
				animate={{ opacity: isLoginOpen || isRegisterOpen ? 1 : 0 }}
				transition={{ duration: 0.3 }}
			/>
			<motion.div
				className='text-center z-50'
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
			>
				<h1 className='text-5xl md:text-6xl font-bold text-white mb-4'>
					MLOps Test Tracker
				</h1>
				<p className='text-lg md:text-xl text-white opacity-80 mb-8'>
					Track and visualize your machine learning experiments with ease
				</p>
				<div className='flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4'>
					<ButtonCustom
						onClick={() => setIsLoginOpen(true)}
						variant='primary'
						className='px-6 py-3 text-lg'
					>
						Login
					</ButtonCustom>
					<ButtonCustom
						onClick={() => setIsRegisterOpen(true)}
						variant='secondary'
						className='px-6 py-3 text-lg'
					>
						Register
					</ButtonCustom>
				</div>
			</motion.div>
			<LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
			<RegisterModal
				isOpen={isRegisterOpen}
				onClose={() => setIsRegisterOpen(false)}
			/>
		</div>
	)
}
