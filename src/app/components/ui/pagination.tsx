'use client'

import { ButtonCustom } from './button-custom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

interface PaginationProps {
	currentPage: number
	totalRows: number
	pageSize: number
	onPageChange: (page: number) => void
}

export const Pagination = ({
	currentPage,
	totalRows,
	pageSize,
	onPageChange,
}: PaginationProps) => {
	const totalPages = Math.ceil(totalRows / pageSize)

	return (
		<div className='mt-4 flex justify-center space-x-2'>
			<ButtonCustom
				onClick={() => onPageChange(Math.max(1, currentPage - 1))}
				disabled={currentPage === 1}
				className='px-4 py-2'
			>
				<FiArrowLeft size={18} />
			</ButtonCustom>
			<span className='text-gray-600 dark:text-gray-300 self-center'>
				Page {currentPage} of {totalPages}
			</span>
			<ButtonCustom
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage >= totalPages}
				className='px-4 py-2'
			>
				<FiArrowRight size={18} />
			</ButtonCustom>
		</div>
	)
}
