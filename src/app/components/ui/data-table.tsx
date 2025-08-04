'use client'

import { motion } from 'framer-motion'
import { ExperimentData } from '../../types'
import { useState } from 'react'
import { FiArrowDown, FiArrowUp } from 'react-icons/fi'

interface DataTableProps {
	data: ExperimentData[]
	onSort: (sortBy: keyof ExperimentData, direction: 'asc' | 'desc') => void
}

export const DataTable = ({ data, onSort }: DataTableProps) => {
	const [sortConfig, setSortConfig] = useState<{
		key: keyof ExperimentData | ''
		direction: 'asc' | 'desc'
	}>({ key: '', direction: 'asc' })

	const handleSort = (key: keyof ExperimentData) => {
		const direction =
			sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
		setSortConfig({ key, direction })
		onSort(key, direction)
	}

	const getSortIcon = (key: keyof ExperimentData) => {
		if (sortConfig.key !== key) return null
		return sortConfig.direction === 'asc' ? (
			<FiArrowUp className='inline ml-2' />
		) : (
			<FiArrowDown className='inline ml-2' />
		)
	}

	return (
		<motion.div
			className='p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md mt-4'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<h3 className='text-lg font-semibold mb-2 text-blue-600'>
				Experimental data
			</h3>
			<div className='overflow-x-auto'>
				<table className='min-w-full table-auto'>
					<thead>
						<tr className='bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200'>
							<th
								className='px-4 py-2 text-left flex items-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700'
								onClick={() => handleSort('experiment_id')}
							>
								Experiment {getSortIcon('experiment_id')}
							</th>
							<th
								className='px-4 py-2 text-left cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700'
								onClick={() => handleSort('metric_name')}
							>
								Metric {getSortIcon('metric_name')}
							</th>
							<th
								className='px-4 py-2 text-left cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700'
								onClick={() => handleSort('step')}
							>
								Step {getSortIcon('step')}
							</th>
							<th
								className='px-4 py-2 text-left cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700'
								onClick={() => handleSort('value')}
							>
								Value {getSortIcon('value')}
							</th>
						</tr>
					</thead>
					<tbody>
						{data.map((row, index) => (
							<motion.tr
								key={index}
								className='border-b dark:border-gray-700 text-gray-700 dark:text-gray-200'
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: index * 0.05 }}
							>
								<td className='px-4 py-2'>{row.experiment_id}</td>
								<td className='px-4 py-2'>{row.metric_name}</td>
								<td className='px-4 py-2'>{row.step}</td>
								<td className='px-4 py-2'>{row.value}</td>
							</motion.tr>
						))}
					</tbody>
				</table>
			</div>
		</motion.div>
	)
}
