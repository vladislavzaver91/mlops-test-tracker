import { NextResponse } from 'next/server'
import { getDb } from '../../../lib/db'

export async function POST(request: Request) {
	try {
		const url = new URL(request.url)
		const clearTable = url.searchParams.get('clear') === 'true'

		const data = await request.json()
		if (!Array.isArray(data) || data.length === 0) {
			return NextResponse.json(
				{ error: 'Invalid or empty data' },
				{ status: 400 }
			)
		}

		const db = await getDb()

		if (clearTable) {
			await db.run('DELETE FROM experiments')
			console.log('Table experiments cleared')
		}

		const stmt = await db.prepare(`
      INSERT INTO experiments (experiment_id, metric_name, step, value)
      VALUES (?, ?, ?, ?)
    `)

		await db.run('BEGIN TRANSACTION')
		for (const row of data) {
			if (
				typeof row.experiment_id === 'string' &&
				typeof row.metric_name === 'string' &&
				typeof row.step === 'number' &&
				typeof row.value === 'number' &&
				!isNaN(row.step) &&
				!isNaN(row.value)
			) {
				await stmt.run(row.experiment_id, row.metric_name, row.step, row.value)
			} else {
				console.warn('Skipping invalid row:', row)
			}
		}
		await db.run('COMMIT')
		await stmt.finalize()
		await db.close()

		return NextResponse.json(
			{ message: 'Data uploaded successfully', rows: data.length },
			{ status: 200 }
		)
	} catch (error) {
		console.error('Error uploading data:', error)
		const errorMessage = error instanceof Error ? error.message : String(error)
		return NextResponse.json(
			{ error: 'Failed to upload data', details: errorMessage },
			{ status: 500 }
		)
	}
}
