'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { InputCustom } from './input-custom'
import { ButtonCustom } from './button-custom'
import { ExperimentData, IFilters } from '../../types'

interface FiltersProps {
	onFilter: (filters: IFilters) => void
	onSort: (sortBy: keyof ExperimentData, direction: 'asc' | 'desc') => void
}

export const Filters = ({ onFilter, onSort }: FiltersProps) => {
	const [metricName, setMetricName] = useState(
		() => localStorage.getItem('filter_metricName') || ''
	)
	const [minValue, setMinValue] = useState(
		() => localStorage.getItem('filter_minValue') || ''
	)
	const [maxValue, setMaxValue] = useState(
		() => localStorage.getItem('filter_maxValue') || ''
	)
	const [experimentId, setExperimentId] = useState(
		() => localStorage.getItem('filter_experimentId') || ''
	)
	const [sortBy, setSortBy] = useState<keyof ExperimentData>(
		() =>
			(localStorage.getItem('filter_sortBy') as keyof ExperimentData) ||
			'experiment_id'
	)
	const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(
		() =>
			(localStorage.getItem('filter_sortDirection') as 'asc' | 'desc') || 'asc'
	)
	const [metrics, setMetrics] = useState<string[]>([])
	const [experiments, setExperiments] = useState<string[]>([])
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const fetchMetadata = async () => {
			try {
				const res = await fetch('/api/metadata')
				if (res.ok) {
					const { metrics, experiments } = await res.json()
					console.log('Metadata:', { metrics, experiments })
					setMetrics(metrics)
					setExperiments(experiments)
				} else {
					setError('Failed to load metadata')
					console.error('Failed to fetch metadata:', res.status, res.statusText)
				}
			} catch (error) {
				setError('Error fetching metadata')
				console.error('Error fetching metadata:', error)
			}
		}
		fetchMetadata()
	}, [])

	useEffect(() => {
		localStorage.setItem('filter_metricName', metricName)
		localStorage.setItem('filter_minValue', minValue)
		localStorage.setItem('filter_maxValue', maxValue)
		localStorage.setItem('filter_sortBy', sortBy)
		localStorage.setItem('filter_sortDirection', sortDirection)
		localStorage.setItem('filter_experimentId', experimentId)
	}, [metricName, minValue, maxValue, sortBy, sortDirection, experimentId])

	const handleApplyFilters = () => {
		if (minValue && maxValue && Number(minValue) > Number(maxValue)) {
			setError('Min value cannot be greater than Max value')
			return
		}
		setError(null)
		console.log('Applying filters:', {
			metricName,
			minValue,
			maxValue,
			sortBy,
			experimentId,
		})
		onFilter({ metricName, minValue, maxValue, sortBy, experimentId })
		onSort(sortBy, sortDirection)
	}

	const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const newSortBy = e.target.value as keyof ExperimentData
		setSortBy(newSortBy)
		const newDirection = sortDirection === 'asc' ? 'desc' : 'asc'
		setSortDirection(newDirection)
		onSort(newSortBy, newDirection)
	}

	return (
		<motion.div
			className='p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md mb-4'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<h2 className='text-lg font-semibold mb-2 text-blue-600'>Filters</h2>
			{error && <div className='text-red-500 mb-2'>{error}</div>}
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4'>
				<div>
					<label className='block text-sm font-medium text-gray-700 dark:text-gray-200'>
						Metric
					</label>
					<select
						value={metricName}
						onChange={e => setMetricName(e.target.value)}
						className='mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200 cursor-pointer'
					>
						<option value=''>All metrics</option>
						{metrics.map(metric => (
							<option key={metric} value={metric}>
								{metric}
							</option>
						))}
					</select>
				</div>
				<div>
					<label className='block text-sm font-medium text-gray-700 dark:text-gray-200'>
						Experiment
					</label>
					<select
						value={experimentId}
						onChange={e => setExperimentId(e.target.value)}
						className='mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200'
					>
						<option value=''>All experiments</option>
						{experiments.map(exp => (
							<option key={exp} value={exp}>
								{exp}
							</option>
						))}
					</select>
				</div>
				<div>
					<label className='block text-sm font-medium text-gray-700 dark:text-gray-200'>
						Min value
					</label>
					<InputCustom
						type='number'
						value={minValue}
						onChange={e => setMinValue(e.target.value)}
						placeholder='0'
						className='mt-1'
					/>
				</div>
				<div>
					<label className='block text-sm font-medium text-gray-700 dark:text-gray-200'>
						Max value
					</label>
					<InputCustom
						type='number'
						value={maxValue}
						onChange={e => setMaxValue(e.target.value)}
						placeholder='1'
						className='mt-1'
					/>
				</div>
				<div>
					<label className='block text-sm font-medium text-gray-700 dark:text-gray-200'>
						Sorting
					</label>
					<select
						value={sortBy}
						onChange={handleSortChange}
						className='mt-1 block w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-3 py-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200'
					>
						<option value='experiment_id'>By Experiment ID</option>
						<option value='metric_name'>By Metric Name</option>
						<option value='step'>By Step</option>
						<option value='value'>By Value</option>
					</select>
				</div>
			</div>
			<ButtonCustom onClick={handleApplyFilters} className='mt-4'>
				Apply
			</ButtonCustom>
		</motion.div>
	)
}
