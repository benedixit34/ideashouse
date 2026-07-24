'use client'

import { myDate } from '@/app/lib/utils'
import GeneralLayout from '@/layouts/GeneralLayout'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { useRouter } from 'next/navigation'
import React, { useState, Suspense } from 'react'
import { useReCaptcha } from 'next-recaptcha-v3'
import { JobOpening } from '../typings/page'
import { toast } from 'react-toastify'
import {
	CircularProgress,
	Grid,
	MenuItem,
	TextField,
	Typography,
} from '@mui/material'
import { useIsMobile } from '../hooks/isMobileHook'
import UploadFileHelper from '../custom/UploadFileHelper'
import client from '@/api/client'
import { useAppSelector } from '@/redux/hooks'
import styles from '@/layouts/layout.module.css'

export default function SingleJobDetails({
	title,
	role,
	description,
	created_at,
	deadline,
	queryId,
}: JobOpening) {
	const [formData, setFormData] = useState({
		first_name: '',
		last_name: '',
		email: '',
		phone: '',
		cv: '',
		cover_letter: '',
		location: 'Nigeria',
	})
	const mobile = useIsMobile()
	const [loading, setLoading] = useState<boolean>(false)
	const locationState = useAppSelector((s) => s.location)
	const router = useRouter()
	const [uploadedFileInfo, setUploadedFileInfo] = useState<any>(null)

	const { executeRecaptcha } = useReCaptcha()
	const handleSubmit = async (e: any) => {
		e.preventDefault()
		// Generate ReCaptcha token
		const token = await executeRecaptcha('form_submit')

		if (token) {
			HandleApplyForJob()
		}
	}

	const HandleApplyForJob = async () => {
		setLoading(true)
		const image: any = new FormData()
		image.append('cv', uploadedFileInfo)
		image.append('first_name', formData.first_name)
		image.append('last_name', formData.last_name)
		image.append('cover_letter', formData.cover_letter)
		image.append('location', formData.location)
		image.append('email', formData.email)
		image.append('phone', formData.phone)
		try {
			const res = await client.post(
				`careers/apply/${queryId}`,
				image,

				{
					headers: {
						'Content-Type': 'multipart/form-data',
					},
				}
			)
			if (res) {
				toast.success('Application Submitted Successfully')
				setFormData({
					first_name: '',
					last_name: '',
					email: '',
					phone: '',
					cv: '',
					cover_letter: '',
					location: 'Nigeria',
				})
				// router?.back()
			}
		} catch (error: any) {
			toast.error(error?.response?.data?.message)
		}
		setLoading(false)
	}
	return (
		<Suspense>
			<GeneralLayout title='Leadership'>
				<main>
					<div
						className={
							styles.containerr +
							' ' +
							'container mx-auto px-4 min-h-[80vh] text-text-black pb-[6rem] '
						}
					>
						<button onClick={() => router.back()}>
							<div className='flex gap-3 items-center mb-16  pt-[10rem]'>
								<ArrowLeftIcon
									style={{
										width: '25px',
										height: '25px',
									}}
								/>
								<p className='text-[25px] text-[#5F5F62] '>
									{title}
								</p>
							</div>
						</button>

						{title && (
							<div className='grid grid-cols-1 sm:grid-cols-5 gap-y-0 gap-x-0 sm:gap-x-14 xl:gap-x-28'>
								<div className='col-span-1 sm:col-span-3 '>
									<h1 className='text-[32px] sm:text-[40px] md:text-[56px] lg:text-[60px] xl:text-[70px] leading-none lg:leading-[60px]'>
										{title}
									</h1>

									<p className='text-[#5F5F62] text-[18px] sm:text-[22px] md:text-[28px] lg:text-[30px] mt-2 mb-5 '>
										Role: {role}
									</p>
									<p className='text-[#5F5F62] mt-2 mb-1 '>
										Date Added : {myDate(created_at)}{' '}
										{'    '}
									</p>
									<p className='text-[#5F5F62] mb-5'>
										Deadline: {deadline}
									</p>

									<div className='text-[15px] sm:text-[17px] md:text-[23px] lg:text-[24px] '>
										<span
											style={{
												fontWeight: 600,
											}}
										>
											Job Details:{' '}
										</span>
										<p
											className='text-[15px] sm:text-[18px]'
											dangerouslySetInnerHTML={{
												__html: description,
											}}
										/>
									</div>
								</div>
							</div>
						)}
						<Typography
							variant='h5'
							fontWeight={600}
							style={{
								marginBottom: 40,
								marginTop: 40,
							}}
						>
							Fill out the form to apply for this post
						</Typography>
						<div
							style={{
								background: '#F5F5F5',
								padding: 15,
							}}
						>
							<Grid container spacing={mobile ? 2 : 6}>
								<Grid item xs={12} md={6}>
									<TextField
										value={formData.first_name}
										onChange={(e) => {
											setFormData({
												...formData,
												first_name: e.target.value,
											})
										}}
										style={{
											marginBottom: 20,
										}}
										fullWidth
										label='First Name'
									/>
									<TextField
										value={formData.last_name}
										onChange={(e) => {
											setFormData({
												...formData,
												last_name: e.target.value,
											})
										}}
										style={{
											marginBottom: 20,
										}}
										fullWidth
										label='Last Name'
									/>
									<TextField
										value={formData.email}
										onChange={(e) => {
											setFormData({
												...formData,

												email: e.target.value,
											})
										}}
										style={{
											marginBottom: 20,
										}}
										fullWidth
										label='Email'
									/>
									<TextField
										value={formData.phone}
										onChange={(e) => {
											setFormData({
												...formData,

												phone: e.target.value,
											})
										}}
										fullWidth
										style={{
											marginBottom: 20,
										}}
										label='Phone Number'
									/>
									<TextField
										select
										value={formData.location}
										onChange={(e) => {
											setFormData({
												...formData,

												location: e.target.value,
											})
										}}
										fullWidth
										style={{
											marginBottom: 20,
										}}
										label='Location'
									>
										{locationState?.data?.map(
											(cur: any, i: number) => (
												<MenuItem
													value={cur.name}
													key={i}
												>
													{cur.name}
												</MenuItem>
											)
										)}
									</TextField>
									{/* <TextField
                value={formData.}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    applicant: {
                      ...formData.applicant,
                      address: e.target.value,
                    },
                  });
                }}
                fullWidth
                style={{
                  marginBottom: 20,
                }}
                label="Address"
              />
              <TextField
                value={formData.applicant.qualification}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    applicant: {
                      ...formData.applicant,
                      qualification: e.target.value,
                    },
                  });
                }}
                fullWidth
                style={{
                  marginBottom: 20,
                }}
                label="Qualification"
              /> */}
								</Grid>
								<Grid item xs={12} md={6}>
									<TextField
										value={formData.cover_letter}
										onChange={(e) => {
											setFormData({
												...formData,
												cover_letter: e.target.value,
											})
										}}
										label='Type cover Letter or more information here'
										fullWidth
										style={{
											height: '100%',
											marginBottom: mobile ? 29 : 0,
										}}
										multiline
										rows={14.2}
									/>
								</Grid>
							</Grid>{' '}
						</div>
						<UploadFileHelper
							uploadedFileInfo={uploadedFileInfo}
							setUploadedFileInfo={(e: any) => {
								setUploadedFileInfo(e)
							}}
						/>
						<button
							onClick={(e) => {
								handleSubmit(e)
							}}
							disabled={loading}
							style={{
								width: '100%',
							}}
							className={`text-base font-medium transition ease-in-out delay-150 leading-6 hover:text-[#fff] bg-gold-primary h-14 w-40 flex justify-center items-center rounded-[10px] hover:shadow-2xl `}
						>
							{loading ? <CircularProgress /> : 'Submit'}
						</button>
					</div>
				</main>
			</GeneralLayout>
		</Suspense>
	)
}
