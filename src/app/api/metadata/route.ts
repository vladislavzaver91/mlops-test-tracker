import { NextResponse } from 'next/server'
import { getDb } from '../../../lib/db'

export async function GET() {
	try {
		const db = await getDb()
		const [metricsResult, experimentsResult] = await Promise.all([
			db.all(
				'SELECT DISTINCT metric_name FROM experiments WHERE metric_name IS NOT NULL'
			),
			db.all(
				'SELECT DISTINCT experiment_id FROM experiments WHERE experiment_id IS NOT NULL'
			),
		])

		const metrics = metricsResult
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			.map((row: any) => row.metric_name)
			.filter(Boolean)
		const experiments = experimentsResult
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			.map((row: any) => row.experiment_id)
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
