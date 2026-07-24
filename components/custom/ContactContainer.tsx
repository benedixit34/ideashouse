'use client'
import React from 'react'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'
import { useIsMobile } from '../hooks/isMobileHook'
import { GOOGLE_MAP } from '@/api/config'
import { LOCATIONPROPS } from '../typings/page'

interface ContactCardProps {
	mapCenter: { lat: number; lng: number }
	data: LOCATIONPROPS
}

const ContactCard: React.FC<ContactCardProps> = ({ mapCenter, data }) => {
	const mapContainerStyle = {
		width: '100%',
		height: '100%',
	}

	const mobile = useIsMobile()

	return (
		<div
			className='flex w-full py-8'
			style={{
				color: '#000',
				display: 'flex',
				justifyContent: 'space-between',
				flexDirection: mobile ? 'column' : 'row',
				gap: 20,
			}}
		>
			<div
				style={{
					width: mobile ? '100%' : '40%',
				}}
			>
				<h1
					className='text-lg font-bold'
					style={{
						fontSize: 35,
						marginBottom: 20,
					}}
				>
					{data?.name}
				</h1>
				<p
					style={{
						fontSize: 20,
						marginBottom: 20,
					}}
				>
					{data?.company_name}
				</p>
				<p
					style={{
						fontSize: 20,
						marginBottom: 10,
						fontWeight: 300,
					}}
				>
					{data?.address}
				</p>
				<p
					style={{
						fontSize: 20,
						marginBottom: 10,
						fontWeight: 300,
					}}
				>
					Email: <span>{data?.email}</span>
				</p>
				<p
					style={{
						fontSize: 20,
						marginBottom: 10,
						fontWeight: 300,
					}}
				>
					Tel: {data?.phone_number}
				</p>
			</div>

			{mapCenter && (
				<div
					style={{
						width: mobile ? '100%' : '60%',
						height: mobile ? 300 : 500,
					}}
				>
					<LoadScript googleMapsApiKey={GOOGLE_MAP}>
						<GoogleMap
							mapContainerStyle={mapContainerStyle}
							center={mapCenter}
							zoom={12}
						>
							<Marker position={mapCenter} />
						</GoogleMap>
					</LoadScript>
				</div>
			)}
		</div>
	)
}

export default ContactCard
