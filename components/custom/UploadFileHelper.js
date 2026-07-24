'use client'
import { Box, ButtonBase, CircularProgress, Typography } from '@mui/material'
import React, { useCallback, useState } from 'react'
import { uploadHelmper } from '../../utils'
import { useDropzone } from 'react-dropzone'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'

import { Close } from '@mui/icons-material'
import Wrapper from './Wrapper'

function UploadFileHelper({
	uploadedFileInfo,
	setUploadedFileInfo = (e) => {},
}) {
	const [loading, setLoading] = useState(false)
	const onDrop = useCallback(async (acceptedFiles) => {
		setLoading(true)

		setUploadedFileInfo(acceptedFiles[0])
		setLoading(false)
	}, [])

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,

		accept: [
			'application/pdf',
			'application/msword',
			'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
		],
		maxSize: 5000000, // 5MB
	})

	return (
		<div
			style={{
				marginTop: 30,
			}}
		>
			<Box
				{...getRootProps()}
				sx={{
					background: isDragActive ? '#CCE5FF' : '#F9F9F9',
					minHeight: 100,
					marginBottom: 5,
					padding: 5,
					borderRadius: 5,
					paddingLeft: { md: 8 },
					paddingRight: { md: 8 },
					cursor: 'pointer',
					border: isDragActive
						? '2px dashed #007BFF'
						: '2px dashed transparent',
				}}
			>
				<input
					disabled={uploadedFileInfo != null}
					{...getInputProps()}
					accept='application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document'
				/>
				{loading ? (
					<div
						style={{
							alignItems: 'center',
							justifyContent: 'center',
							flexDirection: 'row',
							gap: 10,
							display: 'flex',
							height: '100%',
							width: '100%',
						}}
					>
						<CircularProgress />
						<Typography>Uploading .....</Typography>
					</div>
				) : uploadedFileInfo != null ? (
					<div
						style={{
							alignItems: 'center',
							justifyContent: 'center',
							flexDirection: 'row',
							gap: 10,
							display: 'flex',
							height: '100%',
							width: '100%',
						}}
					>
						<Typography>{uploadedFileInfo?.name}</Typography>
						<ButtonBase
							onClick={() => {
								setUploadedFileInfo(null)
							}}
						>
							<Close />
						</ButtonBase>
					</div>
				) : (
					<Wrapper gap={30} ai='center' jc='center'>
						<AddCircleOutlineIcon
							style={{ fontSize: 60, color: '#BCBCBC' }}
						/>
						<div>
							<Typography fontWeight={600}>
								{isDragActive
									? 'DROP YOUR FILES HERE'
									: 'DRAG YOUR FILES HERE OR BROWSE'}
							</Typography>
							<Typography color='GrayText'>
								Attach CV here
							</Typography>
						</div>
					</Wrapper>
				)}
			</Box>
		</div>
	)
}

export default UploadFileHelper
