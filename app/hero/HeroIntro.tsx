import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Parallax } from 'react-scroll-parallax'

const headlines = [
	'A 360° Marketing Communications Agency',
	'Best-in-Class Marketing Solutions',
]

const HeroIntro = () => {
	const [currentIndex, setCurrentIndex] = useState(0)
	const [direction, setDirection] = useState(1)

	useEffect(() => {
		const timer = setInterval(() => {
			setDirection(1)
			setCurrentIndex((prevIndex) => (prevIndex + 1) % headlines.length)
		}, 4000)

		return () => clearInterval(timer)
	}, [])

	return (
		<div className='px-[5%] flex items-center justify-center flex-col bg-[#fff] md:py-[10dvh] py-[10dvh] relative'>
			<div className='relative h-[160px] md:h-[200px] w-full flex items-center justify-center overflow-hidden z-[1] '>
				<AnimatePresence mode='wait' initial={false}>
					<motion.h1
						key={currentIndex}
						initial={{
							y: direction * 60,
							opacity: 0,
							filter: 'blur(8px)',
						}}
						animate={{
							y: 0,
							opacity: 1,
							filter: 'blur(0px)',
						}}
						exit={{
							y: direction * -60,
							opacity: 0,
							filter: 'blur(8px)',
						}}
						transition={{
							y: { type: 'spring', stiffness: 300, damping: 30 },
							opacity: { duration: 0.5 },
							filter: { duration: 0.4 },
						}}
						className='text-[70px] font-semibold bg-transparent w-full leading-[9rem] text-gold-primary max-[642px]:text-[60px] max-[442px]:text-[36px] max-[642px]:leading-[40px] text-center absolute lg:leading-[50px]'
					>
						{headlines[currentIndex]}
					</motion.h1>
				</AnimatePresence>
			</div>
			<Parallax
				translateY={[-30, 100]}
				className='object-contain absolute left-0 w-[30%] bottom-0 opacity-[0.015]'
			>
				<Image
					src='/logo/logo.png'
					className='w-full'
					//   className="object-contain absolute left-0 w-[30%] bottom-0 opacity-40"
					alt='logo'
					width={76}
					height={76}
				/>
			</Parallax>
			<motion.p
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.3, duration: 0.8 }}
				className='md:text-[30px] text-[13px] font-normal md:leading-[40px] break-normal switch-word-case text-bg-black text-center z-[1]'
			>
				Welcome to Ideas House Africa, where we transcend boundaries to
				create unforgettable experiences that resonate with the
				heartbeat of our diverse continent. As an experiential agency,
				we don't just conceptualize events; we craft immersive journeys
				that leave a lasting imprint on the memories of your audience.
			</motion.p>
		</div>
	)
}

export default HeroIntro
