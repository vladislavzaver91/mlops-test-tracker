import { NextResponse } from 'next/server'
import { getDb } from '../../../lib/db'
import { ExperimentData, PaginationResponse } from '../../types'

export async function GET(request: Request) {
	try {
		const url = new URL(request.url)
		const experimentIds =
			url.searchParams.get('experimentIds')?.split(',') || []
		const page = parseInt(url.searchParams.get('page') || '1', 10)
		const pageSize = parseInt(url.searchParams.get('pageSize') || '100', 10)
		const sortBy = url.searchParams.get('sort_by') as
			| keyof ExperimentData
			| null
		const sortDirection = url.searchParams.get('sort_direction') as
			| 'asc'
			| 'desc'
			| null
		const offset = (page - 1) * pageSize

		const db = await getDb()
		let query = `
      SELECT experiment_id, metric_name, step, value
      FROM experiments
      WHERE experiment_id IN (${experimentIds.map(() => '?').join(',')})
    `
		const countQuery = `
	  SELECT COUNT(*) as total
	  FROM experiments
	  WHERE experiment_id IN (${experimentIds.map(() => '?').join(',')})
	`
		const params = [...experimentIds, pageSize, offset]

		if (sortBy) {
			query += ` ORDER BY ${sortBy} ${sortDirection || 'ASC'}`
		}
		query += ' LIMIT ? OFFSET ?'

		const [data, countResult] = await Promise.all([
			db.all(query, params),
			db.get(countQuery, experimentIds),
		])
		await db.close()

		return NextResponse.json(
			{
				data: data as ExperimentData[],
				total: (countResult as { total: number }).total,
			} as PaginationResponse,
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error fetching data:', error)
		const errorMessage = error instanceof Error ? error.message : String(error)
		return NextResponse.json(
			{ error: 'Failed to fetch data', details: errorMessage },
			{ status: 500 }
		)
	}
}
