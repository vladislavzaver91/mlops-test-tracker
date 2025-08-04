import { NextResponse } from 'next/server'
import { getDb } from '../../../lib/db'
import { Database } from 'sqlite'
import { ExperimentRow, MetricRow } from '../../types'

export async function GET() {
	try {
		const db: Database = await getDb()
		const [metricsResult, experimentsResult] = await Promise.all([
			db.all<MetricRow[]>(
				'SELECT DISTINCT metric_name FROM experiments WHERE metric_name IS NOT NULL'
			),
			db.all<ExperimentRow[]>(
				'SELECT DISTINCT experiment_id FROM experiments WHERE experiment_id IS NOT NULL'
			),
		])

		const metrics = metricsResult
			.map((row: MetricRow) => row.metric_name)
			.filter(Boolean)
		const experiments = experimentsResult
			.map((row: ExperimentRow) => row.experiment_id)
			.filter(Boolean)

		console.log('Metadata result:', { metrics, experiments })

		await db.close()

		return NextResponse.json(
			{
				metrics,
				experiments,
			},
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error fetching metadata:', error)
		const errorMessage = error instanceof Error ? error.message : String(error)
		return NextResponse.json(
			{ error: 'Failed to fetch metadata', details: errorMessage },
			{ status: 500 }
		)
	}
}
