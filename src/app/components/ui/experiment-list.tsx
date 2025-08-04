'use client'

interface ExperimentListProps {
	experiments: string[]
	selected: string[]
	onSelect: (selected: string[]) => void
}

export const ExperimentList = ({
	experiments,
	selected,
	onSelect,
}: ExperimentListProps) => {
	const handleToggle = (exp: string) => {
		if (selected.includes(exp)) {
			onSelect(selected.filter(item => item !== exp))
		} else {
			onSelect([...selected, exp])
		}
	}

	return (
		<div className='p-4 bg-white rounded-lg shadow-md'>
			<h2 className='text-lg font-semibold mb-2 text-blue-600'>Experiments</h2>
			{experiments.map(exp => (
				<div
					key={exp}
					className='flex items-center mb-2 text-gray-700 dark:text-gray-200'
				>
					<input
						type='checkbox'
						checked={selected.includes(exp)}
						onChange={() => handleToggle(exp)}
						className='mr-2 cursor-pointer'
					/>
					<span>{exp}</span>
				</div>
			))}
		</div>
	)
}
