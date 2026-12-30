'use client'

import { useCallback, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import { useAppDispatch, useAppSelector } from '@/redux/hooks'
import { get_brands } from '@/redux/features/brands/brandSlices'
import client from '@/api/client'

import ScrollLayout from './scrollLayout'
import GeneralLayout from '@/layouts/GeneralLayout'
import { ParallaxProvider } from 'react-scroll-parallax'

import HeroSectionOne from './hero/HeroSectionOne'
import HeroIntro from './hero/HeroIntro'
import HeroCaseStudyTwo from './hero/HeroCaseStudyTwo'
import HeroServices from './hero/HeroServices'
import HeroPartnersSection from './hero/HeroPartnersSection'
import HeroTestimonials from './hero/HeroTestimonials'
import HeroNewsSection from './hero/HeroNewsSection'
import HeroAwards from './hero/HeroAwards'
import HomeLoader from '../components/loader/HomeLoader'
import { StarIcon } from '@/public/img/RendedIcon'

gsap.registerPlugin(ScrollTrigger)

type Service = {
    id?: number
    name: string
    slug: string
    threeD_icon: string
}

type Blog = {
    id?: number
    slug: string
    title: string
    featured_image: string
    short_description: string
    publication_date: string
}

const HomePage = () => {
    const dispatch = useAppDispatch()
    const brandState = useAppSelector((state) => state.brands)

    const [services, setServices] = useState<Service[]>([])
    const [blogs, setBlogs] = useState<Blog[]>([])

    const [progress, setProgress] = useState(0)
    const [ready, setReady] = useState(false)
    const [error, setError] = useState(false)
    const [showLoader, setShowLoader] = useState(true)

    const [viewUpdatedCountState, setViewUpdatedCountState] = useState(0)

    const loadHomeData = useCallback(async () => {
        setProgress(0)
        setReady(false)
        setError(false)
        setShowLoader(true)

        let completedRequests = 0

        const updateProgress = () => {
            completedRequests += 1
            setProgress(Math.round((completedRequests / 3) * 100))
        }

        try {
            const brandsPromise = dispatch(get_brands())
                .unwrap()
                .then((result) => {
                    updateProgress()
                    return result
                })

            const servicesPromise = client.get('/services').then((response) => {
                updateProgress()
                return response
            })

            const blogsPromise = client.get('/blogs').then((response) => {
                updateProgress()
                return response
            })

            const [brandsResult, servicesResult, blogsResult] =
                await Promise.all([
                    brandsPromise,
                    servicesPromise,
                    blogsPromise,
                ])

            setServices(
                servicesResult.data?.data?.services ?? []
            )
            setViewUpdatedCountState((count) => count + 1)

            setBlogs(
                blogsResult.data?.data?.data ?? []
            )

            // Redux has already received the brands result.
            void brandsResult

            setReady(true)
        } catch (err) {
            console.error('Homepage loading error:', err)
            setError(true)
        }
    }, [dispatch])

    useEffect(() => {
        loadHomeData()
    }, [loadHomeData])

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    useEffect(() => {
        if (!ready) return

        const brandsReveal = document.querySelectorAll('.brand-cont')

        if (brandState?.data && brandState.data.length > 0) {
            gsap.fromTo(
                brandsReveal,
                {
                    clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
                    opacity: 0,
                    y: 5,
                },
                {
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.3,
                    ease: 'power2.out',
                }
            )
        }
    }, [ready, brandState?.data])

    const handleLoaderComplete = useCallback(() => {
        setShowLoader(false)
    }, [])

    useEffect(() => {
        if (!showLoader) {
            ScrollTrigger.refresh()
        }
    }, [showLoader])

    return (
        <div className="bg-bg-black min-h-screen">
            {showLoader && (
                <HomeLoader
                    progress={progress}
                    ready={ready}
                    error={error}
                    onRetry={loadHomeData}
                    onComplete={handleLoaderComplete}
                />
            )}

            <div className={showLoader ? 'invisible' : 'visible'}>
                <ScrollLayout>
                    <GeneralLayout title="Home">
                        <ParallaxProvider>
                            <HeroSectionOne />

                            <HeroIntro />

                            <HeroCaseStudyTwo />

                            <div className="text-[180px] font-normal bg-[#fff] w-full leading-[9rem] max-[642px]:text-[80px] max-[642px]:leading-normal text-bg-black px-[5%] flex items-center gap-5 flex-wrap max-[481px]:gap-1 max-[481px]:!leading-[68px] max-[481px]:!text-[60px] pb-[10dvh]">
                                <span className="overflow-hidden case-text-split">
                                    OUR
                                </span>

                                <span
                                    id="custom-stroke2"
                                    className="hero-text-split overflow-hidden case-text-split"
                                >
                                    SERVICES
                                </span>

                                <span>
                                    <StarIcon
                                        id="star-icon"
                                        className="md:w-[100px] md:h-[100px] w-[50px] h-[50px]"
                                    />
                                </span>
                            </div>

                            <HeroServices serviceData={services} />

                            <HeroPartnersSection />

                            <HeroTestimonials
                                viewUpdatedCount={viewUpdatedCountState}
                            />

                            <HeroNewsSection blogsData={blogs} />

                            <HeroAwards />
                        </ParallaxProvider>
                    </GeneralLayout>
                </ScrollLayout>
            </div>
        </div>
    )
}

export default HomePage
