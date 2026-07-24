import React, { useState, useEffect } from 'react'

// Define the type for the checked items' state
type CheckedItems = {
	[key: string]: boolean
}

interface ContactCheckBoxProps {
	checked?: string[] // Array of initially checked items
	onChecked?: (checkedItems: string[]) => void // Callback function for when items are checked/unchecked
}

const ContactCheckBox: React.FC<ContactCheckBoxProps> = ({
	checked = [],
	onChecked = () => {},
}) => {
	// Initialize state with the checked items prop
	const [checkedItems, setCheckedItems] = useState<CheckedItems>({})

	useEffect(() => {
		const initialCheckedItems: CheckedItems = {}
		checked.forEach((item) => {
			initialCheckedItems[item] = true
		})
		setCheckedItems(initialCheckedItems)
	}, [checked])

	const handleCheckboxChange = (item: string) => {
		setCheckedItems((prevCheckedItems) => {
			const updatedCheckedItems = {
				...prevCheckedItems,
				[item]: !prevCheckedItems[item], // Toggle the checked state
			}
			const updatedCheckedArray = Object.keys(updatedCheckedItems).filter(
				(key) => updatedCheckedItems[key]
			)
			onChecked(updatedCheckedArray) // Call the onChecked callback with the updated array
			return updatedCheckedItems
		})
	}

	// Define the initial list of items
	const items: string[] = [
		'Market & Sales Activation',
		'Market & Consumer Surveys',
		'Merchandising & POS Deployment',
		'Events',
		'Digital',
		'Out of Home',
	]

	return (
		<>
			<p>Services Needed</p>
			<ul
				className='grid grid-cols-3'
				style={{
					// display: 'flex',
					// flexDirection: 'row',
					// justifyContent: 'space-between',
					width: '100%',
					flexWrap: 'wrap',
					gap: 20,
				}}
			>
				{items.map((item, index) => (
					<li key={index} className='flex items-center mb-3'>
						<input
							style={{
								width: 20,
								height: 20,
								borderRadius: '50%',
								border: '1px solid var(--grey-primary)',
								cursor: 'pointer',
							}}
							type='checkbox'
							className='mr-2'
							checked={checkedItems[item] || false}
							onChange={() => handleCheckboxChange(item)}
						/>
						<label
							style={{
								fontSize: 16,
								fontWeight: 400,
							}}
						>
							{item}
						</label>
					</li>
				))}
			</ul>
		</>
	)
}

export default ContactCheckBox
