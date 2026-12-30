import { StarIcon } from '@/public/img/RendedIcon'
import { NIGERIA_ADDRESS } from '@/app/lib/constants'
import { get_location } from '@/redux/features/locations/locationSlice'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import React, { useEffect, useState } from 'react'
import { LOCATIONPROPS } from '../typings/page'
import Image from 'next/image'
import Link from 'next/link'
import client from '@/api/client'
import { toast } from 'react-toastify'
import { useReCaptcha } from 'next-recaptcha-v3'

const FooterTwo = () => {
	const [email, setEmail] = useState('')
	const [loading, setLoading] = useState(false)
	const locationState = useAppSelector((e) => e.location)
	const [locationData, setLocationData] = useState([])
	const dispatch = useAppDispatch()
	useEffect(() => {
		dispatch(get_location())
	}, [])

	const { executeRecaptcha } = useReCaptcha()

	const backToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const handleSubmit = async (e: any) => {
		e.preventDefault()
		// Generate ReCaptcha token
		const token = await executeRecaptcha('form_submit')

		if (token) {
			sendResponse()
		}
	}

	useEffect(() => {
		setLocationData(locationState?.data ?? [])
	}, [locationState])

	const sendResponse = async () => {
		setLoading(true)
		try {
			const res = (await client.post('/newsletters', { email: email }))
				.data
			if (res) {
				toast.success('You have sucessfully subscribe to newsletter')
				setEmail('')
			}
		} catch (error: any) {
			toast.error(error?.response?.data?.message)
		}
		setLoading(false)
	}

	const secondlinks = [
		{
			text: 'About Us',
			href: '/about-us',
		},
		{
			text: 'Services',
			href: '/services',
		},
		{
			text: 'Projects',
			href: '/portfolio/projects',
		},
		{
			text: 'Blog',
			href: '/blogs',
		},
		{
			text: 'Careers',
			href: '/careers',
		},
		{
			text: 'Contact Us',
			href: '/contact',
		},
	]
	return (
		<div className='bg-bg-black relative overflow-hidden'>
			{/* top */}
			<div className='flex md:gap-0 gap-[40px] md:flex-row flex-col px-[5%] md:py-[10dvh] py-[5dvh] justify-between items-start'>
				<div className=' md:w-1/2 w-full flex flex-col gap-7'>
					{/* location */}
					<div className='flex flex-col gap-5 md:w-1/2 w-full'>
						{locationData.map((item: LOCATIONPROPS, index) => {
							return (
								<div
									className='flex gap-4 w-full items-center'
									key={index}
								>
									<div className='w-[45px] h-[45px] bg-[#1c1c1c] rounded-[5px] flex items-center justify-center'>
										<img
											src={
												item.name.toLowerCase() ===
												'nigeria'
													? '/img/nigeria.svg'
													: item.name.toLowerCase() ===
													  'ghana'
													? '/img/ghana.svg'
													: ''
											}
											alt=''
										/>
									</div>

									<h5 className='text-[#fff] italic  uppercase w-[95%] md:text-[16px] text-[12px]'>
										{item.name.toLowerCase() === 'nigeria'
											? NIGERIA_ADDRESS
											: item.address}
									</h5>
								</div>
							)
						})}
					</div>
					{/* Socials */}
					<div className='md:mt-10 mt-5'>
						<h5 className='text-[#606060] md:text-[19px] text-[14px] italic'>
							CONNECT WITH US
						</h5>
						<div className='flex gap-5 mt-4'>
							<a
								className='w-[45px] h-[45px] bg-[#1c1c1c] rounded-[5px] flex items-center justify-center'
								href='https://www.linkedin.com/company/ideas-house/mycompany/'
								target='_blank'
							>
								<img src='/img/youtube.svg' alt='' />
							</a>
							<a
								className='w-[45px] h-[45px] bg-[#1c1c1c] rounded-[5px] flex items-center justify-center'
								href='https://www.instagram.com/ideashouseng/'
								target='_blank'
							>
								<img src='/img/instagram.svg' alt='' />
							</a>
							<a
								className='w-[45px] h-[45px] bg-[#1c1c1c] rounded-[5px] flex items-center justify-center'
								href='https://www.facebook.com/ideashouseng/'
								target='_blank'
							>
								<img src='/img/facebook.svg' alt='' />
							</a>
							<a
								className='w-[45px] h-[45px] bg-[#1c1c1c] rounded-[5px] flex items-center justify-center'
								href='https://x.com/ideashouseng?s=11'
								target='_blank'
							>
								<img src='/img/x.svg' alt='' />
							</a>
						</div>
					</div>
				</div>
				<div className='md:w-[40%] w-full flex items-start flex-col md:gap-20 gap-10'>
					<div className='flex flex-col gap-2'>
						<h5 className='text-[#606060] md:text-[19px] text-[14px] italic'>
							LINKS
						</h5>
						<div className='flex md:gap-7 gap-4 flex-row  flex-wrap'>
							{secondlinks.map((item, index) => {
								return (
									<Link
										key={index}
										href={item.href}
										className='italic text-[#fff] md:text-[19px] text-[14px] hover:text-gold-primary ease duration-500'
									>
										{item.text}
									</Link>
								)
							})}
						</div>
					</div>
					<div className='flex flex-col gap-2 w-full'>
						<h5 className='text-[#606060] md:text-[19px] text-[14px] italic uppercase'>
							Subscribe to get updates
						</h5>
						<div className='flex gap-7 md:items-center md:flex-row flex-col'>
							<input
								type='email'
								placeholder='Email address e.g john@example.com'
								value={email}
								className='w-full md:py-4 py-3 px-4 rounded-[6px] border-[#535353] border bg-[#1c1c1c] md:placeholder:text-[19px] text-[14px]  placeholder:text-[14px] italic text-[#fff] placeholder:text-[#606060] ease duration-500 outline-none focus:outline-none focus:border-[#fff]'
								onChange={(e) => setEmail(e.target.value)}
							/>
							<button
								onClick={(e) => {
									handleSubmit(e)
								}}
								disabled={email === ''}
								className='ease duration-500 py-3 px-10 md:text-[19px] text-[14px] border rounded-full hover:text-bg-black hover:bg-gold-primary cursor-pointer'
							>
								{loading ? 'loading' : 'Subscribe'}
							</button>
						</div>
					</div>
				</div>
			</div>
			{/* divider */}
			<div className='w-full border-b border-[#4B4B4B]'></div>
			{/* bottom */}
			<div className='flex md:flex-row flex-col justify-between items-center py-5 px-[5%] md:gap-0 gap-5'>
				<div className='flex items-center justify-center gap-5 md:flex-row flex-col'>
					<Image
						src='/logo/logo.png'
						alt=''
						width={225}
						height={228}
						className='w-[57px] h-auto'
					/>
					<p className='text-[#FFFFFF] md:text-[19px] text-[14px]   uppercase italic font-normal'>
						© Ideas House {new Date().getFullYear()} - All Rights
						Reserved
					</p>
				</div>
				<div
					className='flex items-center justify-center gap-5 cursor-pointer z-[1]'
					onClick={backToTop}
				>
					<p className='text-[#FFFFFF] md:text-[19px] text-[14px] uppercase italic font-normal'>
						Back to top{' '}
					</p>
					<StarIcon className='md:w-[49px] w-[25px]' />
				</div>
			</div>
			<h1
				className={`!bottom-[-245px] md:bottom-[-200px] duration-[2000ms] absolute ease-in-out  text-[#8989893e] text-[16.5vw] font-[500] tracking-[-0.06em] whitespace-nowrap opacity-60`}
			>
				IDEAS HOUSE
			</h1>
		</div>
	)
}

export default FooterTwo
