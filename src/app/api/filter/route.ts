import { NextResponse } from 'next/server'
import { getDb } from '../../../lib/db'
import { ExperimentData, PaginationResponse } from '../../types'

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url)
	const metricName = searchParams.get('metric_name')
	const minValue = searchParams.get('min_value')
	const maxValue = searchParams.get('max_value')
	const experimentId = searchParams.get('experiment_id')
	const sortBy = searchParams.get('sort_by')
	const sortDirection = searchParams.get('sort_direction') as
		| 'asc'
		| 'desc'
		| null
	const page = parseInt(searchParams.get('page') || '1', 10)
	const pageSize = parseInt(searchParams.get('pageSize') || '100', 10)
	const offset = (page - 1) * pageSize

	console.log('API /filter parameters:', {
		metricName,
		minValue,
		maxValue,
		experimentId,
		sortBy,
		sortDirection,
		page,
		pageSize,
		offset,
	})

	try {
		const db = await getDb()
		let query = 'SELECT * FROM experiments'
		let countQuery = 'SELECT COUNT(*) as total FROM experiments'
		const params: (string | number)[] = []
		const countParams: (string | number)[] = []
		const conditions: string[] = []

		if (metricName || minValue || maxValue || experimentId) {
			query += ' WHERE'
			countQuery += ' WHERE'

			if (metricName) {
				conditions.push('metric_name = ?')
				params.push(metricName)
				countParams.push(metricName)
			}
			if (minValue) {
				const minVal = Number(minValue)
				if (!isNaN(minVal)) {
					conditions.push('value >= ?')
					params.push(minVal)
					countParams.push(minVal)
				} else {
					console.warn('Invalid min_value:', minValue)
				}
			}
			if (maxValue) {
				const maxVal = Number(maxValue)
				if (!isNaN(maxVal)) {
					conditions.push('value <= ?')
					params.push(maxVal)
					countParams.push(maxVal)
				} else {
					console.warn('Invalid max_value:', maxValue)
				}
			}
			if (experimentId) {
				const experimentIds = experimentId
					.split(',')
					.map(id => id.trim())
					.filter(id => id)
				if (experimentIds.length > 0) {
					conditions.push(
						`experiment_id IN (${experimentIds.map(() => '?').join(',')})`
					)
					params.push(...experimentIds)
					countParams.push(...experimentIds)
				} else {
					console.warn('No valid experiment IDs provided:', experimentId)
				}
			}

			if (conditions.length > 0) {
				query += ' ' + conditions.join(' AND ')
				countQuery += ' ' + conditions.join(' AND ')
			} else {
				query = query.replace(' WHERE', '')
				countQuery = countQuery.replace(' WHERE', '')
			}
		}

		const validSortColumns = ['experiment_id', 'metric_name', 'step', 'value']
		if (sortBy && validSortColumns.includes(sortBy)) {
			query += ` ORDER BY ${sortBy} ${sortDirection || 'ASC'}`
		} else if (sortBy) {
			console.warn(`Invalid sortBy parameter: ${sortBy}`)
		}

		query += ' LIMIT ? OFFSET ?'
		params.push(pageSize, offset)

		console.log('SQL Query:', query)
		console.log('SQL Params:', params)

		// Добавляем отладочный запрос для проверки данных
		if (metricName || experimentId) {
			const debugQuery = `
        SELECT COUNT(*) as count, MIN(value) as min_value, MAX(value) as max_value
        FROM experiments
        ${conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : ''}
      `
			const debugResult = await db.get(debugQuery, countParams)
			console.log('Debug Data Check:', debugResult)
		}

		const [rows, countResult] = await Promise.all([
			db.all(query, params),
			db.get(countQuery, countParams),
		])

		console.log('Query Result:', {
			rows,
			total: (countResult as { total: number }).total,
		})

		await db.close()

		return NextResponse.json(
			{
				data: rows as ExperimentData[],
				total: (countResult as { total: number }).total,
			} as PaginationResponse,
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error fetching filtered data:', error)
		const errorMessage = error instanceof Error ? error.message : String(error)
		return NextResponse.json(
			{ error: 'Failed to fetch data', details: errorMessage },
			{ status: 500 }
		)
	}
}
