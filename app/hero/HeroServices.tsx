import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import client from '@/api/client'

type Service = {
	id?: number
	name: string
	slug: string
	threeD_icon: string
}

type HeroServicesProps = {
	serviceData?: Service[]
	setViewUpdatedCount?: React.Dispatch<React.SetStateAction<number>>
	viewUpdatedCount?: number
}

const HeroServices = ({
	serviceData: providedServiceData,
	setViewUpdatedCount,
}: HeroServicesProps) => {
	const [fetchedServiceData, setFetchedServiceData] = useState<Service[]>([])
	const serviceData = providedServiceData ?? fetchedServiceData
	const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>(
		'down'
	)

	useEffect(() => {
		if (providedServiceData) return

		let cancelled = false
		client
			.get('/services')
			.then((response) => {
				if (cancelled) return
				setFetchedServiceData(response.data?.data?.services ?? [])
				setViewUpdatedCount?.((count) => count + 1)
			})
			.catch((error) => {
				console.error('Failed to load services:', error)
			})

		return () => {
			cancelled = true
		}
	}, [providedServiceData, setViewUpdatedCount])

	const handleScroll = (event: WheelEvent) => {
		if (event.deltaY < 0) {
			setScrollDirection('up')
		} else {
			setScrollDirection('down')
		}
	}

	useEffect(() => {
		window.addEventListener('wheel', handleScroll)

		return () => {
			window.removeEventListener('wheel', handleScroll)
		}
	}, [])
	return (
		<div>
			<div className='w-full items-center justify-center flex flex-col '>
				{serviceData.map((item: Service, index: number) => (
					<Link
						className={`xl:text-[120px] uppercase font-normal bg-transparent w-full xl:!leading-[9rem]  max-[642px]:text-[80px] max-[442px]:!text-[50px] max-[642px]:leading-normal max-[406px]:!text-[38px] max-[406px]:leading-[38px] flex flex-col items-center justify-center md:h-[100dvh] h-[60dvh] sticky top-0 cursor-pointer lg:text-[40px] overflow-hidden text-center lg:!leading-[44px]  ${
							index % 2 === 1 ? 'bg-bg-black' : 'bg-[#323232]'
						}`}
						href={{
							pathname: '/services/view',
							query: {
								id: item?.slug,
							},
						}}
						key={index} // Don't forget to add a key prop for list items
					>
						<div
							// translateY={
							//   index === serviceData.length - 1
							//     ? [-217, 190]
							//     : scrollDirection === "up"
							//     ? [30, -217]
							//     : [-217, 30]
							// } // Change values for the last item
							// speed={200}
							className='flex w-full flex-col items-center justify-center relative'
						>
							<span className='z-[2] px-[5%]'>
								{item.name.split(' ')[0]}
							</span>
							<div className='absolute md:w-[30%] w-[60%] opacity-10'>
								<Image
									src={item.threeD_icon}
									alt=''
									width={400}
									height={400}
									className='w-full h-auto object-contain'
								/>
							</div>
							<span id='custom-stroke' className='z-[2] px-[5%]'>
								{item.name.split(' ').slice(1).join(' ')}
							</span>
						</div>
					</Link>
				))}

				{/* {serviceData.map((item: any, index: number) => (
          <Link
            className={`text-[120px] uppercase font-normal bg-transparent w-full leading-[9rem]  max-[642px]:text-[80px] max-[442px]:!text-[50px] max-[642px]:leading-normal flex flex-col items-center justify-center h-[100dvh] sticky top-0 cursor-pointer overflow-hidden text-center ${
              index % 2 === 1 ? "bg-bg-black" : "bg-[#323232]"
            }`}
            href={{
              pathname: "/services/view",
              query: {
                id: item?.slug,
              },
            }}
            key={index} // Don't forget to add a key prop for list items
          >
            <div className="flex w-full flex-col items-center justify-center relative">
              <span className="z-[2]">{item.name.split(" ")[0]}</span>
              <div className="absolute md:w-[30%] w-[60%] opacity-10">
                <img src={item.threeD_icon} alt="" className="object-contain" />
              </div>
              <span id="custom-stroke" className="z-[2]">
                {item.name.split(" ").slice(1).join(" ")}
              </span>
            </div>
          </Link>
        ))} */}

				{/* <Link
          className="text-[120px] uppercase font-normal bg-transparent w-full leading-[9rem]  max-[642px]:text-[80px] max-[642px]:leading-normal flex flex-col items-center justify-start  h-[100dvh] bg-[#000]  sticky top-0 overflow-hidden cursor-pointer"
          href={{
            pathname: "/services/view",
            query: {
              id: "ideation",
            },
          }}
        >
          <div className="w-full flex justify-center items-center h-full">
            <Parallax
              translateY={[-217, 80]}
              speed={200}
              className="overflow-hidden flex flex-col items-center justify-center"
            >
              <span className="">Market</span>
              <span id="custom-stroke" className="">
                and Consumer Surveys
              </span>
            </Parallax>
          </div>
        </Link> */}
			</div>
		</div>
	)
}

export default HeroServices
