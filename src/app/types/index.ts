import { JSX } from 'react'

export interface ExperimentData {
	experiment_id: string
	metric_name: string
	step: number
	value: number
}

export interface IFilters {
	metricName: string
	minValue: string
	maxValue: string
	sortBy: string
	experimentId: string
}

export interface PaginationResponse {
	data: ExperimentData[]
	total: number
}

export type SectionType = 'upload' | 'experiments' | 'filters'

export interface NavItem {
	label: string
	icon: JSX.Element
	section: SectionType
}

export interface MetricRow {
	metric_name: string
}

export interface ExperimentRow {
	experiment_id: string
}
