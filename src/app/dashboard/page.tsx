'use client'

import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Sidebar } from '../components/ui/sidebar'
import { Header } from '../components/ui/header'
import { FileUpload } from '../components/ui/file-upload'
import { Filters } from '../components/ui/filters'
import { ExperimentList } from '../components/ui/experiment-list'
import { MetricCharts } from '../components/ui/metric-charts'
import { ExportButton } from '../components/ui/export-button'
import { useRouter } from 'next/navigation'
import { DataTable } from '../components/ui/data-table'
import { motion } from 'framer-motion'
import {
	ExperimentData,
	IFilters,
	PaginationResponse,
	SectionType,
} from '../types'
import { Pagination } from '../components/ui/pagination'
import { ScrollToTopButton } from '../components/ui/scroll-to-top-button'

export default function DashboardPage() {
	const [experimentIds, setExperimentIds] = useState<string[]>([])
	const [filteredData, setFilteredData] = useState<ExperimentData[]>([])
	const [selectedExperiments, setSelectedExperiments] = useState<string[]>([])
	const [currentSection, setCurrentSection] = useState<SectionType>('upload')
	const [isDarkMode, setIsDarkMode] = useState(false)
	const [isSidebarOpen, setIsSidebarOpen] = useState(false)
	const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
	const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false)
	const [page, setPage] = useState(1)
	const [totalRows, setTotalRows] = useState(0)
	const [sortBy, setSortBy] = useState<keyof ExperimentData>('experiment_id')
	const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

	const pageSize = 100
	const router = useRouter()

	useEffect(() => {
		if (!localStorage.getItem('user')) {
			router.push('/')
		}
		const savedTheme = localStorage.getItem('theme')
		if (savedTheme === 'dark') {
			setIsDarkMode(true)
			document.documentElement.classList.add('dark')
		}
	}, [router])

	useEffect(() => {
		if (currentSection === 'experiments' && selectedExperiments.length > 0) {
			fetchData()
		}
	}, [selectedExperiments, page, sortBy, sortDirection, currentSection])

	const fetchData = async (filters: Partial<IFilters> = {}) => {
		try {
			const query = new URLSearchParams({
				page: page.toString(),
				pageSize: pageSize.toString(),
				...(sortBy && { sort_by: sortBy }),
				...(sortDirection && { sort_direction: sortDirection }),
				...(filters.experimentId
					? { experiment_id: filters.experimentId }
					: selectedExperiments.length > 0
					? { experiment_id: selectedExperiments.join(',') }
					: {}),
				...(filters.metricName && { metric_name: filters.metricName }),
				...(filters.minValue && { min_value: filters.minValue }),
				...(filters.maxValue && { max_value: filters.maxValue }),
			})

			console.log('Fetching data with query:', query.toString())

			const res = await fetch(`/api/filter?${query.toString()}`)
			if (res.ok) {
				const { data, total }: PaginationResponse = await res.json()
				console.log('Fetched data:', { data, total })
				setFilteredData(data)
				setTotalRows(total)
				if (data.length === 0) {
					toast.info('No data matches the applied filters.')
				}
			} else {
				console.error('Fetch error:', res.status, res.statusText)
				toast.error('Data loading error')
			}
		} catch (error) {
			console.error('Error fetching data:', error)
			toast.error('Server error')
		}
	}

	const handleUpload = (newExperimentIds: string[]) => {
		setExperimentIds(newExperimentIds)
		setCurrentSection('experiments')
	}

	const handleFilter = async (filters: IFilters) => {
		console.log('Applying filters:', filters)
		await fetchData(filters)
		toast.success('Filters applied!')
	}

	const handleSort = (key: keyof ExperimentData, direction: 'asc' | 'desc') => {
		console.log('Sorting by:', key, direction)
		setSortBy(key)
		setSortDirection(direction)
	}

	const toggleTheme = () => {
		setIsDarkMode(!isDarkMode)
		if (!isDarkMode) {
			document.documentElement.classList.add('dark')
			localStorage.setItem('theme', 'dark')
		} else {
			document.documentElement.classList.remove('dark')
			localStorage.setItem('theme', 'light')
		}
	}

	return (
		<div className='min-h-screen bg-gray-100 dark:bg-gray-900 flex relative pb-40'>
			{(isEditProfileOpen || isChangePasswordOpen) && (
				<motion.div
					className='absolute inset-0 bg-opacity-50 backdrop-blur-sm z-40'
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.3 }}
				/>
			)}
			<Sidebar
				onNavigate={setCurrentSection}
				isOpen={isSidebarOpen}
				setIsOpen={setIsSidebarOpen}
				isDarkMode={isDarkMode}
				toggleTheme={toggleTheme}
			/>
			<div className={`flex-1 ${!isSidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}>
				<Header
					title='MLOps Test Tracker'
					isDarkMode={isDarkMode}
					toggleTheme={toggleTheme}
					isEditProfileOpen={isEditProfileOpen}
					setIsEditProfileOpen={setIsEditProfileOpen}
					isChangePasswordOpen={isChangePasswordOpen}
					setIsChangePasswordOpen={setIsChangePasswordOpen}
				/>
				<main className='p-4 max-w-[1440px] mx-auto'>
					{currentSection === 'upload' && (
						<FileUpload
							onUpload={handleUpload}
							onNavigate={setCurrentSection}
						/>
					)}
					{currentSection === 'filters' && (
						<Filters onFilter={handleFilter} onSort={handleSort} />
					)}
					{experimentIds.length > 0 && currentSection === 'experiments' && (
						<ExperimentList
							experiments={experimentIds}
							selected={selectedExperiments}
							onSelect={setSelectedExperiments}
						/>
					)}
					{selectedExperiments.length > 0 && (
						<>
							<MetricCharts
								data={filteredData}
								selectedExperiments={selectedExperiments}
							/>
							<DataTable data={filteredData} onSort={handleSort} />
							<Pagination
								currentPage={page}
								totalRows={totalRows}
								pageSize={pageSize}
								onPageChange={setPage}
							/>
							<ExportButton />
						</>
					)}
					<ScrollToTopButton />
				</main>
			</div>
		</div>
	)
}
