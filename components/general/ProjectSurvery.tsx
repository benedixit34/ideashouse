'use client'
import React from 'react'
import { useIsMobile } from '../hooks/isMobileHook'
export interface PROJECTSURVERYPROPS {
	background: string
	borderColor: string
	value: string
	title: string
}
interface ProjectData {
	id: number
	project_id: number
	data_name: string
	data_value: string
	created_at: string
	updated_at: string
	background?: string
	borderColor?: string
}
export default function ProjectSurvery({
	background,
	borderColor,
	created_at,
	data_name,
	data_value,
	id,
	project_id,

	updated_at,
}: ProjectData) {
	const mobile = useIsMobile()
	return (
		<div
			style={{
				height: mobile ? 179 : 230,
				width: mobile ? '48%' : '30%',
				backgroundColor: background,
				border: `1px solid ${borderColor}`,
				padding: 20,
				borderRadius: 20,
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			<h1
				style={{
					fontSize: mobile ? 50 : 80,
					fontWeight: 300,
					color: '#000',
				}}
			>
				{data_value}
			</h1>
			<p style={{ fontSize: 20 }}>{data_name}</p>
		</div>
	)
}
