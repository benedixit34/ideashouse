'use client'

// pages/index.tsx
import { useEffect, useRef, useState } from 'react'
import GeneralLayout from '@/layouts/GeneralLayout'
import ScrollLayout from '../scrollLayout'
import { ParallaxProvider } from 'react-scroll-parallax'
import { gsap, Expo } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import HeroAboutPage from './HeroAboutPage'
import ExperienceAboutPage from './ExperienceAboutPage'
import AboutImageSlider from './AboutImageSlider'
import CoreValuesPage from './CoreValuesPage'
import HeroPartnersSection from '../hero/HeroPartnersSection'
import HeroAwards from '../hero/HeroAwards'
import AboutTeamPage from './AboutTeamPage'

gsap.registerPlugin(ScrollTrigger)

const AboutPage = () => {
	return (
		<div className='bg-bg-black'>
			<ScrollLayout>
				<GeneralLayout title='text-test'>
					<ParallaxProvider>
						<HeroAboutPage />
						<ExperienceAboutPage />
						<AboutImageSlider />
						<CoreValuesPage />
						<HeroPartnersSection />
						<HeroAwards />
						<AboutTeamPage />
					</ParallaxProvider>
				</GeneralLayout>
			</ScrollLayout>
		</div>
	)
}

export default AboutPage
