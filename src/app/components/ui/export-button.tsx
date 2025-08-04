'use client'
import html2canvas from 'html2canvas'
import { FiDownload } from 'react-icons/fi'

export const ExportButton = () => {
	const handleExport = async () => {
		const chartContainer = document.querySelector(
			'.recharts-responsive-container'
		)
		if (chartContainer) {
			const canvas = await html2canvas(chartContainer as HTMLElement)
			const link = document.createElement('a')
			link.href = canvas.toDataURL('image/png')
			link.download = 'chart.png'
			link.click()
		}
	}

	return (
		<button
			onClick={handleExport}
			className='mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center'
		>
			<FiDownload className='mr-2' /> Exporting charts
		</button>
	)
}
