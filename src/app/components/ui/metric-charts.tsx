'use client'

import { useState } from 'react'
import {
	LineChart,
	Line,
	ScatterChart,
	Scatter,
	BarChart,
	Bar,
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	Legend,
	ResponsiveContainer,
} from 'recharts'
import { motion } from 'framer-motion'
import { ExperimentData } from '../../types'

interface MetricChartsProps {
	data: ExperimentData[]
	selectedExperiments: string[]
}

export const MetricCharts = ({
	data,
	selectedExperiments,
}: MetricChartsProps) => {
	const [chartType, setChartType] = useState<
		'line' | 'scatter' | 'bar' | 'area'
	>('line')
	const metrics = [...new Set(data.map(row => row.metric_name))]

	const chartOptions = [
		{ value: 'line', label: 'Line' },
		{ value: 'scatter', label: 'Scatter' },
		{ value: 'bar', label: 'Bar' },
		{ value: 'area', label: 'Area' },
	]

	const aggregatedData = metrics.map(metric => {
		const metricData = data.filter(row => row.metric_name === metric)
		const groupedByExperiment = selectedExperiments.map(exp => {
			const expData = metricData
				.filter(row => row.experiment_id === exp)
				.sort((a, b) => a.step - b.step)
				.slice(0, 1000)
			return { experiment_id: exp, data: expData }
		})
		return { metric, groupedByExperiment }
	})

	return (
		<motion.div
			className='p-4 bg-white dark:bg-gray-900 rounded-lg shadow-md'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<div className='flex justify-end mb-4'>
				<select
					value={chartType}
					onChange={e =>
						setChartType(e.target.value as 'line' | 'scatter' | 'bar' | 'area')
					}
					className='rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white'
				>
					{chartOptions.map(option => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
			</div>
			{aggregatedData.map(({ metric, groupedByExperiment }) => (
				<motion.div
					key={metric}
					className='mb-8'
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.2 }}
				>
					<h3 className='text-md font-semibold mb-2 text-blue-600'>{metric}</h3>
					<ResponsiveContainer width='100%' height={300}>
						{chartType === 'line' ? (
							<LineChart data={groupedByExperiment.flatMap(g => g.data)}>
								<CartesianGrid strokeDasharray='3 3' />
								<XAxis dataKey='step' />
								<YAxis />
								<Tooltip />
								<Legend />
								{groupedByExperiment.map((group, index) => (
									<Line
										key={group.experiment_id}
										type='monotone'
										dataKey='value'
										name={group.experiment_id}
										stroke={
											['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#ff4d4f'][
												index % 5
											]
										}
										data={group.data}
									/>
								))}
							</LineChart>
						) : chartType === 'scatter' ? (
							<ScatterChart data={groupedByExperiment.flatMap(g => g.data)}>
								<CartesianGrid strokeDasharray='3 3' />
								<XAxis dataKey='step' />
								<YAxis />
								<Tooltip />
								<Legend />
								{groupedByExperiment.map((group, index) => (
									<Scatter
										key={group.experiment_id}
										name={group.experiment_id}
										data={group.data}
										fill={
											['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#ff4d4f'][
												index % 5
											]
										}
									/>
								))}
							</ScatterChart>
						) : chartType === 'bar' ? (
							<BarChart data={groupedByExperiment.flatMap(g => g.data)}>
								<CartesianGrid strokeDasharray='3 3' />
								<XAxis dataKey='step' />
								<YAxis />
								<Tooltip />
								<Legend />
								{groupedByExperiment.map((group, index) => (
									<Bar
										key={group.experiment_id}
										dataKey='value'
										name={group.experiment_id}
										fill={
											['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#ff4d4f'][
												index % 5
											]
										}
									/>
								))}
							</BarChart>
						) : (
							<AreaChart data={groupedByExperiment.flatMap(g => g.data)}>
								<CartesianGrid strokeDasharray='3 3' />
								<XAxis dataKey='step' />
								<YAxis />
								<Tooltip />
								<Legend />
								{groupedByExperiment.map((group, index) => (
									<Area
										key={group.experiment_id}
										type='monotone'
										dataKey='value'
										name={group.experiment_id}
										fill={
											['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#ff4d4f'][
												index % 5
											]
										}
										stroke={
											['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#ff4d4f'][
												index % 5
											]
										}
										data={group.data}
									/>
								))}
							</AreaChart>
						)}
					</ResponsiveContainer>
				</motion.div>
			))}
		</motion.div>
	)
}
