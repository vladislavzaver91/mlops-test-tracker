'use client'

import { useRef, useState } from 'react'
import Papa from 'papaparse'
import { toast } from 'react-toastify'
import { motion } from 'framer-motion'
import { ButtonCustom } from './button-custom'
import { FiUpload } from 'react-icons/fi'

interface FileUploadProps {
	onUpload: (experimentIds: string[]) => void
	onNavigate: (page: 'upload' | 'experiments' | 'filters') => void
}

export const FileUpload = ({ onUpload, onNavigate }: FileUploadProps) => {
	const [file, setFile] = useState<File | null>(null)
	const [isUploading, setIsUploading] = useState(false)
	const [progress, setProgress] = useState(0)
	const [clearTable, setClearTable] = useState(false)

	const fileInputRef = useRef<HTMLInputElement>(null)
	const processedRowsRef = useRef(0)

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files[0]) {
			setFile(e.target.files[0])
			console.log('Selected file:', e.target.files[0].name)
		}
	}

	const handleUpload = async () => {
		if (!file) {
			toast.error('Select a file to download')
			return
		}

		setIsUploading(true)
		setProgress(0)
		processedRowsRef.current = 0
		const chunkSize = 5000
		let chunk: {
			experiment_id: string
			metric_name: string
			step: number
			value: number
		}[] = []
		const experimentIds = new Set<string>()

		Papa.parse(file, {
			header: true,
			skipEmptyLines: true,
			step: (row, parser) => {
				const data = row.data as {
					experiment_id: string
					metric_name: string
					step: string
					value: string
				}
				if (data.experiment_id && data.metric_name && data.step && data.value) {
					const formattedRow = {
						experiment_id: data.experiment_id,
						metric_name: data.metric_name,
						step: parseInt(data.step, 10),
						value: parseFloat(data.value),
					}
					if (!isNaN(formattedRow.step) && !isNaN(formattedRow.value)) {
						chunk.push(formattedRow)
						experimentIds.add(data.experiment_id)
						processedRowsRef.current++
						if (processedRowsRef.current % 10000 === 0) {
							setProgress(
								Math.min((processedRowsRef.current / 500001) * 100, 99)
							)
						}
					}
				}
				if (chunk.length >= chunkSize) {
					parser.pause()
					sendChunk(
						chunk,
						clearTable && processedRowsRef.current === chunkSize
					).then(() => {
						chunk = []
						parser.resume()
					})
				}
			},
			complete: async () => {
				if (chunk.length > 0) {
					await sendChunk(chunk, false)
				}
				if (experimentIds.size === 0) {
					setIsUploading(false)
					toast.error('CSV file is empty or has an incorrect format')
					return
				}
				onUpload([...experimentIds])
				toast.success('The file has been successfully uploaded!')
				onNavigate('experiments')
				setProgress(100)
				setIsUploading(false)
			},
			error: error => {
				console.error('Parse error:', error)
				toast.error('Error when uploading a file')
				setIsUploading(false)
			},
		})
	}

	const sendChunk = async (
		chunk: {
			experiment_id: string
			metric_name: string
			step: number
			value: number
		}[],
		clear: boolean
	) => {
		try {
			const res = await fetch(`/api/upload?clear=${clear}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(chunk),
			})
			if (!res.ok) {
				throw new Error('Failed to send chunk')
			}
			const responseData = await res.json()
			console.log('Chunk uploaded:', responseData)
		} catch (error) {
			console.error('Error sending chunk:', error)
			toast.error('Error when sending data')
		}
	}

	return (
		<motion.div
			className='p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			<input
				type='file'
				accept='.csv'
				onChange={handleFileChange}
				className='hidden'
				ref={fileInputRef}
			/>
			<motion.button
				onClick={() => fileInputRef.current?.click()}
				className='flex items-center justify-center max-w-60 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700'
				whileTap={{ scale: 0.95 }}
				disabled={isUploading}
			>
				<FiUpload className='mr-2' />
				{file ? file.name : 'Choose CSV-file'}
			</motion.button>
			<div className='flex items-center mt-2'>
				<input
					type='checkbox'
					id='clearTable'
					checked={clearTable}
					onChange={e => setClearTable(e.target.checked)}
					className='mr-2'
					disabled={isUploading}
				/>
				<label
					htmlFor='clearTable'
					className='text-sm text-gray-600 dark:text-gray-300'
				>
					Clear previous data
				</label>
			</div>
			{isUploading && (
				<div className='mt-2'>
					<div className='w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700'>
						<div
							className='bg-blue-500 h-2.5 rounded-full'
							style={{ width: `${progress}%` }}
						></div>
					</div>
					<p className='text-sm text-gray-600 dark:text-gray-300 mt-1'>
						Loading: {progress.toFixed(0)}%
					</p>
				</div>
			)}
			<ButtonCustom
				onClick={handleUpload}
				disabled={!file || isUploading}
				className='mt-4 max-w-60 px-4 py-2'
			>
				{isUploading ? 'Loading...' : 'Upload CSV'}
			</ButtonCustom>
		</motion.div>
	)
}
