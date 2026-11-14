'use client'

import Image from 'next/image'
import Link from 'next/link'
import Paragraph from './Paragraph'
import { MapPinIcon } from '@heroicons/react/24/solid'
import { useEffect, useState } from 'react'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { useReCaptcha } from 'next-recaptcha-v3'
import client from '@/api/client'
import { toast } from 'react-toastify'
import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { get_location } from '@/redux/features/locations/locationSlice'
import { LOCATIONPROPS } from '../typings/page'
import { Facebook, Instagram, LinkedIn, Twitter, X } from '@mui/icons-material'
import styles from '@/layouts/layout.module.css'

export default function Footer() {
	const [email, setEmail] = useState('')
	const [loading, setLoading] = useState(false)

	const locationState = useAppSelector((e) => e.location)

	const { executeRecaptcha } = useReCaptcha()

	const handleSubmit = async (e: any) => {
		e.preventDefault()
		// Generate ReCaptcha token
		const token = await executeRecaptcha('form_submit')

		if (token) {
			sendResponse()
		}
	}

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

	const socials = [
		{
			text: 'LinkedIn',
			href: 'https://www.linkedin.com/company/ideas-house/mycompany/',
			image: <LinkedIn />,
			// image: '/icons/linkedin.png',
		},
		{
			text: 'Instagram',
			href: 'https://www.instagram.com/ideashouseng/',
			image: <Instagram />,
		},
		{
			text: 'Facebook',
			href: 'https://www.facebook.com/ideashouseng/',
			image: <Facebook />,
		},
		{
			text: 'Twitter',
			href: 'https://x.com/ideashouseng?s=11',
			image: <X className='' />,
		},
	]

	const footlinks = [
		{
			text: 'Cookie Policy',
			href: '/cookies',
		},
		{
			text: 'Privacy Policy',
			href: '/privacy',
		},
	]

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
	]

	return (
		<footer className='bg-[#000] pt-12 pb-4 -mt-1'>
			<div className={styles.containerr + ' ' + 'container mx-auto px-4'}>
				<div className='grid grid-cols-2 md:grid-cols-6 gap-4'>
					<div className='mb-6 md:mt-0 col-span-2'>
						{locationState?.data?.length > 0 &&
							locationState?.data?.map(
								(item: LOCATIONPROPS, index: number) => (
									<div key={index} className='mb-6'>
										<h4 className='flex gap-2 items-center text-[var(--grey-primary)] font-normal mb-6 text-[20px] '>
											<MapPinIcon
												style={{
													color: `var(--grey-primary)`,
												}}
												className='size-5'
											/>
											<span>{item.name}</span>
										</h4>

										<h2 className='font-bold text-lg w-full sm:w-[60%] '>
											{item.address}
										</h2>
									</div>
								)
							)}
					</div>
					<div>
						<h4 className='flex items-center text-[var(--grey-primary)] font-normal mb-6 text-lg '>
							Links
						</h4>
						<ul className=''>
							{secondlinks?.map((item: any, index: number) => (
								<li
									className=' text-[#fff] mb-5 hover:text-[var(--gold-primary)] '
									key={index}
								>
									<Link href={item.href}> {item.text} </Link>
								</li>
							))}
						</ul>
					</div>

					<div className='mb-4 md:mt-0'>
						<h4 className='flex items-center text-[var(--grey-primary)] font-normal mb-6 text-lg '>
							Connect with us
						</h4>

						<ul>
							{socials?.map((item: any, index: number) => (
								<li key={index}>
									<Link
										href={item.href}
										className=' gap-3 items-center text-[#fff] flex w-[7rem] mb-5 hover:text-[var(--gold-primary)]'
									>
										{item.image}
										<span className=''>{item.text}</span>
									</Link>
								</li>
							))}
						</ul>
					</div>
					<div className='col-span-2'>
						<h4 className='flex items-center text-[var(--grey-primary)] font-normal mb-6 text-lg '>
							Subscribe to get updates
						</h4>

						<h4 className='text-white mb-5'>Email</h4>

						<input
							type='text'
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							className='border border-[#595956] bg-text-black h-[50px] text-[#595956] px-4 w-full sm:w-[80%] mb-8 focus:shadow-none  '
							placeholder='Enter email address'
						/>

						<button
							onClick={(e) => {
								handleSubmit(e)
							}}
							disabled={email === ''}
							className='flex bg-text-black border-white border px-8 h-[46px] pb-[.2rem] justify-center items-center rounded-[36px] text-lg font-medium hover:bg-gold-primary hover:text-[#000] hover:shadow-md hover:shadow-grey-primary '
						>
							{loading ? 'loading' : 'Subscribe'}
							<ArrowRightIcon className='size-4 ml-2' />
						</button>
					</div>
				</div>

				<div className='border-b border-[#5C5C5C] pb-8 pt-6 mb-5'></div>

				<div>
					<div className='block md:flex justify-between items-end'>
						<div className='mt-3 md:mt-0 block md:flex items-end gap-9'>
							<Image
								src='/logo/logo.png'
								className='object-contain w-auto h-[57px] mb-2 sm:mb-0'
								alt='logo'
								width={65}
								height={57}
							/>
							<Paragraph color='white' mode='sm'>
								© Ideas House 2024 - All Rights Reserved
							</Paragraph>
						</div>
						{/* <div className='flex gap-7 mt-2 sm:mt-0'>
							{footlinks?.map((item: any, index: number) => (
								<Link
									key={index}
									className='text-[#fff] font-medium text-sm '
									href={item.href}
								>
									{item.text}
								</Link>
							))}
						</div> */}
					</div>
				</div>
			</div>
		</footer>
	)
}
