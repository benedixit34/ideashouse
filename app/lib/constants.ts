export const NIGERIA_ADDRESS =
	'GlassHouse, 24 Odunukan Street, Off Opebi Link Bridge Oregun Ikeja'

export const NAVIGATION = [
	{
		number: '01',
		value: 'Home',
		link: '/hero',
	},
	{
		number: '02',
		value: 'About Us',
		link: '/about-us',
	},
	{
		number: '03',
		value: 'Services',
		link: '/services',
	},
	{
		number: '04',
		value: 'Portfolio',
		link: '/portfolio',
		dropdown: [
			{
				name: 'Projects',
				href: '/portfolio/projects',
			},
			{
				name: 'Clients',
				href: '/portfolio/clients',
			},
			{
				name: 'Awards',
				href: '/portfolio/awards',
			},
		],
	},
	{
		number: '05',
		value: 'Case Study',
		link: '/case-studies',
	},
	// {
	//   value: "My Music",
	//   link: "/shop",
	// },
	{
		number: '06',
		value: 'Blog',
		link: '/blogs?page=1',
	},
	{
		number: '07',
		value: 'Contact',
		link: '/contact',
	},
]
