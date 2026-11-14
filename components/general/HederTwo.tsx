/* eslint-disable @typescript-eslint/no-unused-vars */
import {
	Dispatch,
	SetStateAction,
	useCallback,
	useEffect,
	useState,
} from 'react'
import { NAVIGATION } from '@/app/lib/constants'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { ArrowRightAlt, ChevronRight } from '@mui/icons-material'
import { motion, AnimatePresence } from 'framer-motion'

interface NavbarProps {
	isOpen: boolean
	setIsOpen: Dispatch<SetStateAction<boolean>>
}

interface NavbarItem {
	number: string
	value: string
	link: string
	dropdown?: {
		name: string
		href: string
	}[]
}
const Navbar = ({ isOpen, setIsOpen }: NavbarProps) => {
	const [animate, setAnimate] = useState(false)
	const [hidden, setHidden] = useState('hidden')
	const [currentItemHover, setCurrentItemHover] = useState(-100)
	const router = useRouter()
	useEffect(() => {
		return () => {
			// Cleanup logic (if needed)
		}
	}, [isOpen, animate])
	const route = (link: string) => {
		setHidden('block')
		setAnimate(true)
		router.push(link)
		const timeoutId = setTimeout(() => {
			setAnimate(false)

			setIsOpen(false)
		}, 0)
		const timeoutId2 = setTimeout(() => {
			window.scrollTo({
				top: 0,
				behavior: 'smooth',
			})
		}, 0)

		return () => {
			clearTimeout(timeoutId)
			clearTimeout(timeoutId2)
		}
	}

	const [isSmallHeight, setIsSmallHeight] = useState(false)

	useEffect(() => {
		const updateHeight = () => {
			setIsSmallHeight(window.innerHeight <= 662)
		}

		// Initial check
		updateHeight()
		window.addEventListener('resize', updateHeight)

		return () => {
			window.removeEventListener('resize', updateHeight)
		}
	}, [])

	const [lastScrollY, setLastScrollY] = useState(0)
	const [scrollDirection, setScrollDirection] = useState<
		'up' | 'down' | null
	>('up')

	const handleScroll = useCallback(() => {
		if (typeof window === 'undefined') return

		const currentScrollY = window.scrollY

		if (currentScrollY >= 500 && lastScrollY < 500) {
		}

		if (currentScrollY < lastScrollY) {
			if (scrollDirection !== 'up') {
				setScrollDirection('up')
			}
		} else if (currentScrollY > lastScrollY) {
			if (scrollDirection !== 'down') {
				setScrollDirection('down')
			}
		}

		setLastScrollY(currentScrollY)
	}, [lastScrollY, scrollDirection])
	useEffect(() => {
		if (typeof window === 'undefined') return

		window.addEventListener('scroll', handleScroll)
		return () => {
			window.removeEventListener('scroll', handleScroll)
		}
	}, [handleScroll])

	const [activeDropdown, setActiveDropdown] = useState<number | null>(null)

	return (
		<div>
			<ToastContainer />
			<div
				className={`bg-bg-black ${
					isOpen
						? 'top-[0%]'
						: isSmallHeight
						? 'top-[-150%]'
						: 'top-[-130%] md:top-[-100%] mid:top-[-130%]'
				} w-full fixed flex h-[100dvh] flex-col items-center z-10 ease-in-out duration-[1000ms]`}
			>
				<div className='flex w-full justify-between items-center p-5 '>
					<Link
						href='/'
						onClick={() => route('/')}
						className='mt-0 py-3 px-7 text-white cursor-pointer'
					>
						<Image
							src='/logo/logo.png'
							className={`object-contain  ${
								isSmallHeight
									? 'md:w-[50px] w-[40px]'
									: 'md:w-[60px] w-[40px]'
							}`}
							alt='logo'
							width={76}
							height={76}
						/>
					</Link>
					<div
						className='flex flex-col items-center justify-center gap-2 left-0 md:left-[-3%] relative cursor-pointer w-[88px] overflow-hidden'
						onClick={() => {
							setIsOpen(false)
						}}
					>
						<div
							className={` ${
								isOpen ? 'translate-x-0 ' : 'translate-x-[100%]'
							} w-full h-[2px] bg-[#fff] transition ease-in-out delay-10`}
						></div>
						<p className='text-greyed text-[12px] font-[500]'>
							Hide
						</p>
					</div>
				</div>
				{/* bottomfooter */}
				<div className='flex flex-row max-[603px]:flex-col w-full justify-between items-center max-[603px]:items-start'>
					<div
						className={`w-fit px-[5%] flex flex-col  ${
							isSmallHeight
								? 'gap-3 md:mt-0 mt-0'
								: 'gap-7 md:mt-10 mt-10'
						} [@media(max-height:897px)]:gap-3 max-[603px]:gap-5 justify-center items-start max-[603px]:!w-full`}
					>
						{NAVIGATION.map((item: NavbarItem, index) => (
							<div key={index} className='relative'>
								{item.dropdown ? (
									<div
										className={`relative w-fit flex items-center justify-start group cursor-pointer overflow-hidden ease duration-500 ${
											currentItemHover < 0
												? 'opacity-100'
												: currentItemHover == index
												? 'opacity-100'
												: 'opacity-20'
										}`}
										onClick={() => {
											setActiveDropdown(
												activeDropdown === index
													? null
													: index
											)
										}}
										onMouseOver={() =>
											setCurrentItemHover(index)
										}
										onMouseLeave={() =>
											setCurrentItemHover(-100)
										}
									>
										<h1
											className={`group-hover:left-[0px] absolute left-[-80px] text-gold-primary ${
												isSmallHeight
													? 'text-[20px]'
													: 'text-[30px]'
											} ease duration-500 delay-100 italic`}
										>
											{item.number}
										</h1>
										<h1
											className={`${
												isSmallHeight
													? 'text-[35px]'
													: 'text-[50px]'
											} text-[#fff] group-hover:ml-[4.5rem] font-[500] ease duration-500 [@media(max-height:897px)]:text-[39px]`}
										>
											{item.value}
										</h1>
										{item.dropdown != null && (
											<ChevronRight
												className={`${
													activeDropdown
														? 'rotate-90'
														: 'rotate-0'
												} h-10 w-10 transition ease-in-out duration-500`}
											/>
										)}

										<div className='group-hover:w-full w-0 h-[2px] ease duration-500  bg-[#fff] absolute bottom-[4px]'></div>
									</div>
								) : (
									<Link
										href={item.link}
										className={`relative w-fit flex items-center justify-start group cursor-pointer overflow-hidden ease duration-500 ${
											currentItemHover < 0
												? 'opacity-100'
												: currentItemHover == index
												? 'opacity-100'
												: 'opacity-20'
										}`}
										onClick={() => route(item.link)}
										onMouseOver={() =>
											setCurrentItemHover(index)
										}
										onMouseLeave={() =>
											setCurrentItemHover(-100)
										}
									>
										<h1
											className={`group-hover:left-[0px] absolute left-[-80px] text-gold-primary ${
												isSmallHeight
													? 'text-[20px]'
													: 'text-[30px]'
											} ease duration-500 delay-100 italic`}
										>
											{item.number}
										</h1>
										<h1
											className={`${
												isSmallHeight
													? 'text-[35px]'
													: 'text-[50px]'
											} text-[#fff] group-hover:ml-[4.5rem] font-[500] ease duration-500 [@media(max-height:897px)]:text-[39px]`}
										>
											{item.value}
										</h1>
										{item.dropdown != null && (
											<ChevronRight
												className={`${
													activeDropdown
														? 'rotate-90'
														: 'rotate-0'
												} h-10 w-10 transition ease-in-out duration-500`}
											/>
										)}

										<div className='group-hover:w-full w-0 h-[2px] ease duration-500  bg-[#fff] absolute bottom-[4px]'></div>
									</Link>
								)}

								{item.dropdown && (
									<AnimatePresence>
										{activeDropdown === index && (
											<motion.div
												initial={{
													opacity: 0,
													scale: 0.95,
												}}
												animate={{
													opacity: 1,
													scale: 1,
												}}
												exit={{
													opacity: 0,
													scale: 0.95,
												}}
												transition={{
													duration: 0.2,
													ease: 'easeOut',
												}}
												className='absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-[#fff] ring-1 ring-black ring-opacity-5 z-20'
											>
												<div
													className='py-1'
													role='menu'
												>
													{item.dropdown.map(
														(
															dropdownItem,
															dropdownIndex
														) => (
															<Link
																key={
																	dropdownIndex
																}
																href={
																	dropdownItem.href
																}
																className='block px-4 py-2 text-m font-bold text-bg-black hover:text-gold-primary ease-in-out duration-500 hover:pl-4'
																onClick={() => {
																	route(
																		dropdownItem.href
																	)
																	setActiveDropdown(
																		null
																	)
																}}
															>
																{
																	dropdownItem.name
																}
															</Link>
														)
													)}
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								)}
							</div>
						))}
					</div>
					<div
						className={`flex flex-col items-start pr-[5%] w-1/3 max-[603px]:w-full max-[603px]:px-[5%] max-[603px]:items-end ${
							isSmallHeight ? 'text-sm' : ''
						}`}
					>
						<div className='max-[603px]:flex max-[603px]:flex-col max-[603px]:items-end w-full'>
							<h5
								className={`text-[#595959] italic w-fit ${
									isSmallHeight ? 'text-sm mb-2' : ''
								}`}
							>
								Contact Us
							</h5>
							<a
								href='mailto:ideashouse@ideashouseng.com'
								className={`text-[#fff] italic ${
									isSmallHeight ? 'mt-4 text-sm' : 'mt-8'
								} max-[603px]:mt-3 uppercase`}
							>
								Ideashouse@IDEASHOUSENG.COM
							</a>
							{/* <h5
								className={`text-[#fff] italic ${
									isSmallHeight ? 'mt-4 text-sm' : 'mt-8'
								} max-[603px]:mt-3 uppercase`}
							>
								info@ideashousegh.com
							</h5> */}
						</div>
						<div
							className={`${
								isSmallHeight ? 'mt-6' : 'mt-10'
							} max-[603px]:hidden`}
						>
							<h5
								className={`text-[#595959] italic ${
									isSmallHeight ? 'text-sm' : ''
								}`}
							>
								Location
							</h5>
							<div
								className={`flex gap-4 ${
									isSmallHeight ? 'mt-4' : 'mt-8'
								} w-full items-center`}
							>
								<div
									className={`${
										isSmallHeight
											? 'w-[35px] h-[35px]'
											: 'w-[45px] h-[45px]'
									} bg-[#1c1c1c] rounded-[5px] flex items-center justify-center`}
								>
									<img
										src='/img/nigeria.svg'
										alt=''
										className={
											isSmallHeight ? 'scale-75' : ''
										}
									/>
								</div>

								<h5
									className={`text-[#fff] italic uppercase w-[95%] ${
										isSmallHeight ? 'text-sm' : ''
									}`}
								>
									Glass House, Beside 24 Odunukan Avenue, Off
									Oregun-Opebi, Ikeja, Lagos, Nigeria.
								</h5>
							</div>
							<div
								className={`flex gap-4 ${
									isSmallHeight ? 'mt-4' : 'mt-8'
								} w-full items-center`}
							>
								<div
									className={`${
										isSmallHeight
											? 'w-[35px] h-[35px]'
											: 'w-[45px] h-[45px]'
									} bg-[#1c1c1c] rounded-[5px] flex items-center justify-center`}
								>
									<img
										src='/img/ghana.svg'
										alt=''
										className={
											isSmallHeight ? 'scale-75' : ''
										}
									/>
								</div>

								<h5
									className={`text-[#fff] italic uppercase w-[95%] ${
										isSmallHeight ? 'text-sm' : ''
									}`}
								>
									25, Abese Street, First Step Junction, La,
									Accra, Ghana.
								</h5>
							</div>
						</div>
						<div
							className={`${
								isSmallHeight ? 'mt-6' : 'mt-10'
							} max-[603px]:hidden`}
						>
							<h5
								className={`text-[#595959] italic ${
									isSmallHeight ? 'text-sm' : ''
								}`}
							>
								Social
							</h5>
							<div
								className={`flex gap-5 ${
									isSmallHeight ? 'mt-4' : 'mt-8'
								}`}
							>
								<a
									className={`${
										isSmallHeight
											? 'w-[35px] h-[35px]'
											: 'w-[45px] h-[45px]'
									} bg-[#1c1c1c] rounded-[5px] flex items-center justify-center`}
									href='https://www.linkedin.com/company/ideas-house/mycompany/'
									target='_blank'
								>
									<img
										src='/img/youtube.svg'
										alt=''
										className={
											isSmallHeight ? 'scale-75' : ''
										}
									/>
								</a>
								<a
									className={`${
										isSmallHeight
											? 'w-[35px] h-[35px]'
											: 'w-[45px] h-[45px]'
									} bg-[#1c1c1c] rounded-[5px] flex items-center justify-center`}
									href='https://www.instagram.com/ideashouseng/'
									target='_blank'
								>
									<img
										src='/img/instagram.svg'
										alt=''
										className={
											isSmallHeight ? 'scale-75' : ''
										}
									/>
								</a>
								<a
									className={`${
										isSmallHeight
											? 'w-[35px] h-[35px]'
											: 'w-[45px] h-[45px]'
									} bg-[#1c1c1c] rounded-[5px] flex items-center justify-center`}
									href='https://www.facebook.com/ideashouseng/'
									target='_blank'
								>
									<img
										src='/img/facebook.svg'
										alt=''
										className={
											isSmallHeight ? 'scale-75' : ''
										}
									/>
								</a>
								<a
									className={`${
										isSmallHeight
											? 'w-[35px] h-[35px]'
											: 'w-[45px] h-[45px]'
									} bg-[#1c1c1c] rounded-[5px] flex items-center justify-center`}
									href='https://x.com/ideashouseng?s=11'
									target='_blank'
								>
									<img
										src='/img/x.svg'
										alt=''
										className={
											isSmallHeight ? 'scale-75' : ''
										}
									/>
								</a>
							</div>
						</div>
					</div>
				</div>

				<h1
					className={` ${
						isOpen == true
							? 'bottom-[-30px] md:bottom-[-200px] duration-[2000ms]'
							: 'bottom-[-100%] duration-[2000ms]'
					} fixed  ease-in-out  text-[#ececec] text-[16.5vw] z-[-1] font-[500] tracking-[-0.06em] whitespace-nowrap opacity-60`}
				>
					IDEAS HOUSE
				</h1>
			</div>
			{/* ) : ( */}
			<div
				className={`${
					typeof window !== 'undefined' && window.scrollY >= 200
						? 'bg-bg-black'
						: '!bg-[#b2222200]'
				} ${
					scrollDirection === 'up' ? 'top-0' : 'top-[-100%]'
				} flex items-center justify-between sm:justify-between px-[5%] w-full p-5 fixed pointer-events-auto z-[9] ease duration-500`}
			>
				<Link href={'/'}>
					<Image
						src='/logo/logo.png'
						className='object-contain md:w-[60px] w-[40px]'
						alt='logo'
						width={76}
						height={76}
					/>
				</Link>
				<div
					className='sm:gap-0 gap-1 flex flex-col md:w-[58px] sm:w-fit h-fit sm:h-fit cursor-pointer mix-blend-auto z-[20]'
					onClick={() => {
						setIsOpen(true)
					}}
				>
					<div className='flex flex-col gap-1'>
						{/* <div className="w-full h-[2px] bg-[#fff] block"></div> */}
						<div className='w-full h-[2px] bg-[#fff] md:block hidden'></div>
						<div className='w-full h-[2px] bg-[#fff] block'></div>
					</div>
					<p className='md:font-semibold md:text-[15px] text-[12px] text-[#fff] cursor-pointer semi:block sm:block '>
						MENU
					</p>
				</div>
			</div>
			{/* )} */}
		</div>
	)
}

export default Navbar
