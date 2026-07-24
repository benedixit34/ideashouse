import { Award } from '@/components/typings/page'
import dayjs, { Dayjs } from 'dayjs'

export const formatCurrency = (amount: number) => {
	return (amount / 100).toLocaleString('en-US', {
		style: 'currency',
		currency: 'USD',
	})
}

export const formatDateToLocal = (
	dateStr: string,
	locale: string = 'en-US'
) => {
	const date = new Date(dateStr)
	const options: Intl.DateTimeFormatOptions = {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	}
	const formatter = new Intl.DateTimeFormat(locale, options)
	return formatter?.format(date)
}

export const generatePagination = (currentPage: number, totalPages: number) => {
	// If the total number of pages is 7 or less,
	// display all pages without any ellipsis.
	if (totalPages <= 7) {
		return Array.from({ length: totalPages }, (_, i) => i + 1)
	}

	// If the current page is among the first 3 pages,
	// show the first 3, an ellipsis, and the last 2 pages.
	if (currentPage <= 3) {
		return [1, 2, 3, '...', totalPages - 1, totalPages]
	}

	// If the current page is among the last 3 pages,
	// show the first 2, an ellipsis, and the last 3 pages.
	if (currentPage >= totalPages - 2) {
		return [1, 2, '...', totalPages - 2, totalPages - 1, totalPages]
	}

	// If the current page is somewhere in the middle,
	// show the first page, an ellipsis, the current page and its neighbors,
	// another ellipsis, and the last page.
	return [
		1,
		'...',
		currentPage - 1,
		currentPage,
		currentPage + 1,
		'...',
		totalPages,
	]
}

export function comma(Num: string) {
	//function to add commas to textboxes
	// $("#value").val($("#value").val().replace(/[^0-9,]/g, ''));
	Num = parseFloat(Num).toFixed(0)
	Num += ''
	Num = Num.replace(',', '')
	Num = Num.replace(',', '')
	Num = Num.replace(',', '')
	Num = Num.replace(',', '')
	Num = Num.replace(',', '')
	Num = Num.replace(',', '')
	// Num = Num.replace(',', '');
	let x, x1, x2
	x = Num.split('.')
	x1 = x[0]
	x2 = x.length > 1 ? '.' + x[1] : ''
	var rgx = /(\d+)(\d{3})/
	while (rgx.test(x1)) x1 = x1.replace(rgx, '$1' + ',' + '$2')
	return x1 + x2
}
export function myDate(dat: string | Date) {
	return dayjs(dat).locale('en').format('DD MMMM YYYY')
}

export const formatDate = (
	date_string: string | Dayjs,
	full: boolean = false
) => {
	date_string = dayjs(date_string)

	return date_string.isSame(dayjs(), 'day')
		? date_string.format('h:mm A')
		: date_string.isSame(dayjs(), 'year')
		? date_string.format(`MMM D${full ? ', h:mmA' : ''}`)
		: date_string.format(`MMM D, YYYY ${full ? 'h:mmA' : ''}`)
}

export const caseStudies = [
	{
		id: 1,
		title: 'A Red Christmas Party',
		body: 'Island Block Party “A Red Christmas Party” The event was sponsored by Johnnie walker “RED” Island Block Party “A Red Christmas ...',
		image: '/home/a_red_christmas_party.png',
	},
	{
		id: 2,
		title: 'Johnny Drille Concert',
		body: 'Island Block Party “A Red Christmas Party” The event was sponsored by Johnnie walker “RED” Island Block Party “A Red Christmas ...',
		image: '/home/Johnny_drill_concert.png',
	},
	{
		id: 3,
		title: 'Guinness Bright House',
		body: 'Island Block Party “A Red Christmas Party” The event was sponsored by Johnnie walker “RED” Island Block Party “A Red Christmas ...',
		image: '/home/guineess_bright_house.png',
	},
	{
		id: 4,
		title: 'A Red Christmas Party',
		body: 'Island Block Party “A Red Christmas Party” The event was sponsored by Johnnie walker “RED” Island Block Party “A Red Christmas ...',
		image: '/home/a_red_christmas_party.png',
	},
]

export const Projectsurvery = [
	{
		background: '#FFCB2814',
		borderColor: '#FFCB28',
		value: '11.6k',
		title: 'samples given',
	},
	{
		background: '#F5F5F5',
		borderColor: '#A6A29D',
		value: '04',
		title: 'months activations',
	},
	{
		background: '#FFCB2814',
		borderColor: '#FFCB28',
		value: '06',
		title: 'samples given',
	},
]

export const services = [
	{
		id: 1,
		title: 'Market and Sales Activation',
		body: 'We bring brands to life by connecting it with consumers across all relevant touch points and We bring brands to life by connecting',
		icon: '/services/sales_market_activation-icon.png',
		image: '/services/market-sales.png',
	},
	{
		id: 2,
		title: 'Ideation',
		body: 'We bring brands to life by connecting it with consumers across all relevant touch points and We bring brands to life by connecting',
		icon: '/services/ideation-icon.png',
		image: '/services/ideation.png',
	},
	{
		id: 3,
		title: 'Market and Consumer Survey',
		body: 'We bring brands to life by connecting it with consumers across all relevant touch points and We bring brands to life by connecting',
		icon: '/services/survey-icon.png',
		image: '/services/survey.png',
	},
	{
		id: 4,
		title: 'Merchandising & POS Deployment',
		body: 'We bring brands to life by connecting it with consumers across all relevant touch points and We bring brands to life by connecting',
		image: '/services/merchandising.png',
		icon: '/services/merchandising-icon.png',
	},
	{
		id: 5,
		title: 'Events',
		body: 'We bring brands to life by connecting it with consumers across all relevant touch points and We bring brands to life by connecting',
		icon: '/services/events-icon.png',
		image: '/services/events.png',
	},
]

export const clients = [
	{
		id: 1,
		image1: '/clients/4x/Google_2.png',
		image2: '/clients/4x/Google.png',
	},
	{
		id: 2,
		image1: '/clients/4x/5alive_2.png',
		image2: '/clients/4x/5alive.png',
	},
	{
		id: 3,
		image1: '/clients/4x/cerelac_2.png',
		image2: '/clients/4x/cerelac.png',
	},
	{
		id: 4,
		image1: '/clients/4x/dangote_2.png',
		image2: '/clients/4x/dangote.png',
	},
	{
		id: 5,
		image1: '/clients/4x/airtel_2.png',
		image2: '/clients/4x/airtel.png',
	},
	{
		id: 6,
		image1: '/clients/4x/kansaiplascon_2.png',
		image2: '/clients/4x/kansaiplascon.png',
	},
	{
		id: 4,
		image1: '/clients/4x/dangote_2.png',
		image2: '/clients/4x/dangote.png',
	},
	{
		id: 5,
		image1: '/clients/4x/airtel_2.png',
		image2: '/clients/4x/airtel.png',
	},
	{
		id: 6,
		image1: '/clients/4x/kansaiplascon_2.png',
		image2: '/clients/4x/kansaiplascon.png',
	},
	{
		id: 1,
		image1: '/clients/4x/Google_2.png',
		image2: '/clients/4x/Google.png',
	},
	{
		id: 2,
		image1: '/clients/4x/5alive_2.png',
		image2: '/clients/4x/5alive.png',
	},
	{
		id: 3,
		image1: '/clients/4x/cerelac_2.png',
		image2: '/clients/4x/cerelac.png',
	},
	{
		id: 1,
		image1: '/clients/4x/Google_2.png',
		image2: '/clients/4x/Google.png',
	},
	{
		id: 2,
		image1: '/clients/4x/5alive_2.png',
		image2: '/clients/4x/5alive.png',
	},
	{
		id: 6,
		image1: '/clients/4x/kansaiplascon_2.png',
		image2: '/clients/4x/kansaiplascon.png',
	},
	{
		id: 3,
		image1: '/clients/4x/cerelac_2.png',
		image2: '/clients/4x/cerelac.png',
	},
	{
		id: 4,
		image1: '/clients/4x/dangote_2.png',
		image2: '/clients/4x/dangote.png',
	},
	{
		id: 5,
		image1: '/clients/4x/airtel_2.png',
		image2: '/clients/4x/airtel.png',
	},
	{
		id: 4,
		image1: '/clients/4x/dangote_2.png',
		image2: '/clients/4x/dangote.png',
	},
	{
		id: 1,
		image1: '/clients/4x/Google_2.png',
		image2: '/clients/4x/Google.png',
	},
	{
		id: 6,
		image1: '/clients/4x/kansaiplascon_2.png',
		image2: '/clients/4x/kansaiplascon.png',
	},
	{
		id: 2,
		image1: '/clients/4x/5alive_2.png',
		image2: '/clients/4x/5alive.png',
	},
	{
		id: 3,
		image1: '/clients/4x/cerelac_2.png',
		image2: '/clients/4x/cerelac.png',
	},
	{
		id: 5,
		image1: '/clients/4x/airtel_2.png',
		image2: '/clients/4x/airtel.png',
	},
	{
		id: 5,
		image1: '/clients/4x/airtel_2.png',
		image2: '/clients/4x/airtel.png',
	},
	{
		id: 6,
		image1: '/clients/4x/kansaiplascon_2.png',
		image2: '/clients/4x/kansaiplascon.png',
	},
	{
		id: 1,
		image1: '/clients/4x/Google_2.png',
		image2: '/clients/4x/Google.png',
	},
]

export const reviews = [
	{
		id: 1,
		name: 'Boye Adefila,',
		organization: 'Marketing Simplified',
		organizationLogo: '/img/mtn.png',
		position: 'CEO, Marketing Simplified.',
		para: 'Ideal place to work if I was still in the labour market! They are a marketing service company founded on the critical belief that all brilliant marketing solutions depend on brilliant ideas. Any good agency can execute. Ideating after identifying the real problem is where the craft comes alive!',
	},
	{
		id: 2,
		name: '	Olayinka Afolabi-Ajasa,',
		organization: 'Beer Barn',
		organizationLogo: '/img/mtn.png',
		position: '	Commercial Marketing Manager, Reserve Diageo.',
		para: 'Hello Team IDH,  Thank you for coming out guns blazing to the activation at Beer Barn yesterday. It was indeed a great night, and our trade partners/consumers were quite pleased.',
	},
	{
		id: 3,
		name: 'Omotayo George,',
		organization: 'MTN Metaverse',
		organizationLogo: '/img/mtn.png',
		position: 'Senior Manager, Youth Segment, MTN.',
		para: 'This is to say a big thank you from the team and I for going all out to ensure the success of the MTN Pulse Campus Invasion in Calabar. From the look and feel to the students’ experience, Ideas House really came out prepared.  There were naturally key learnings and feedback to be exchanged however, it was an overall success. We look forward to even greater future together.',
	},
	{
		id: 4,
		name: 'Ifeoma Agu,',
		organization: 'Guinness Nigeria',
		organizationLogo: '/img/mtn.png',
		position:
			'Marketing Manager, International Premium Spirit and Reserve brands Guinness Nigeria.',
		para: 'Good one, Love the pictures from Johnny Walker Heavenly Bodies and I am really impressed with the turnaround time on this.',
	},
	{
		id: 5,
		name: 'Oyewole Funmilola,',
		organization: 'Nestle Milo Nigeria',
		organizationLogo: '/img/mtn.png',
		position:
			'Category Development Manager Grassroot and BTL Activation, Nestle Milo Nigeria.',
		para: 'I want to say thank you to everyone for a most successful event. Well done, Team.',
	},
]

export const blogPosts = [
	{
		id: 1,
		image: '/home/News_Insight_1.png',
		title: 'AFCON Cup shows how tech is often VAR from ideal',
		para: 'The modern game is now one in which fans have a deep understanding of what is happening live, where they can make up their own minds from home or in the stadium.',
		tags: ['Ideas', 'News'],
	},
	{
		id: 2,
		image: '/home/News_Insight_2.png',
		title: 'How Data Can Inform Better Experience',
		para: 'The modern game is now one in which fans have a deep understanding of what is happening live, where they can make up their own minds from home or in the stadium.',
		tags: ['Industry', 'News'],
	},
	{
		id: 3,
		image: '/home/News_Insight_2.png',
		title: 'AFCON Cup shows how tech is often VAR from ideal',
		para: 'The modern game is now one in which fans have a deep understanding of what is happening live, where they can make up their own minds from home or in the stadium.',
		tags: ['Ideas'],
	},
	{
		id: 4,
		image: '/home/News_Insight_2.png',
		title: 'AFCON Cup shows how tech is often VAR from ideal',
		para: 'The modern game is now one in which fans have a deep understanding of what is happening live, where they can make up their own minds from home or in the stadium.',
		tags: ['Ideas'],
	},
]

export const aboutMetrics = [
	{ id: 1, name: 'AGE', amount: 15, text: 'Years In Existence' },
	{ id: 2, name: 'BUSINESS IMPACT', amount: 2300, text: 'Brand Activations' },
	{ id: 3, name: 'CAPACITY', amount: 3000, text: 'Ad-hoc Staff' },
	{ id: 4, name: 'INFRASTRUCTURE', amount: 7, text: 'Offices' },
]

export const about_slider_images = [
	'/About/office2.jpg',
	'/About/office3.jpg',
	'/About/office5.jpg',
	'/About/office1.jpg',
	'/About/office4.jpg',
	'/About/office6.jpg',
]

export const value_options = [
	'Integrity',
	'Professionalism',
	'Operational Excellence',
	'Sense of Urgency',
	'Commitment to Continuous Improvement',
]

export const value_options2 = [
	{
		id: 1,
		value: 'Integrity',
		description:
			'Integrity guides our every step, ensuring trust in all we do.',
	},
	{
		id: 2,
		value: 'Professionalism',
		description:
			'is our hallmark, delivering top-notch  solutions with finesse and expertise.',
	},
	{
		id: 3,
		value: 'Excellence',
		description:
			'Operational excellence fuels our drive, as we strive for perfection in every project, big or small.',
	},
	{
		id: 4,
		value: 'Urgency',
		description:
			'Sense of urgency propels us forward, turning ideas into action with speed and efficiency.',
	},
	{
		id: 5,
		value: 'Improvement',
		description:
			'Commitment to continuous improvement is our mantra, pushing boundaries and raising bar, every single day.',
	},
]

export const want_options = [
	'Writing and Research',
	'Technical Direction',
	'Production Co-ordinator',
	'Events role',
	'Other roles',
]

export const about_awards = [
	'/about/exman.png',
	'/about/greatplace2work.png',
	'/about/exman.png',
	'/about/greatplace2work.png',
]

export const about_office_images = ['/About/team.png', '/About/team.png']

export const leaders = [
	{
		id: 1,
		image: '/About/leader1.jpg',
		name: 'Kehinde Salami',
		slug: 'kehinde-salami',
		position: 'Group MD, Ideas House.',
		para: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
	},
	{
		id: 2,
		image: '/About/leader2.jpg',
		name: 'Temitope Olukoya',
		slug: 'temitope-olukoya',
		position: 'Head Finance & Corporate Services.',
		para: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
	},
	{
		id: 3,
		image: '/About/leader3.jpg',
		name: 'Johnson Obisan',
		slug: 'johnson-obisan',
		position: 'Head, Creatives Design and Digital.',
		para: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
	},
	{
		id: 4,
		image: '/About/leader4.jpg',
		name: 'Adeyinka Adebayo',
		slug: 'adeyinka-adebayo',
		position: 'Senior Account Director.',
		para: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
	},
]

export function groupByDate(arr: Award[] | null): [string, Award[]][] {
	const grouped: { [year: string]: Award[] } = {}

	// Group awards by year
	arr?.forEach((item) => {
		const year = item!?.year
		if (!grouped[year]) {
			grouped[year] = []
		}
		grouped[year].push(item)
	})

	// Convert object to array of tuples
	const result: [string, Award[]][] = Object.entries(grouped)

	return result
}
// Example usage:
// const awardsByDate = groupByDate(Awardata);

export const jobs = [
	{
		id: 1,
		title: 'Marketing Director (6 Months freelance contract)',
		location: 'Lagos, Nigeria',
	},
	{
		id: 2,
		title: 'Resource and Operations Assistant',
		location: 'Accra, Ghana',
	},
	{
		id: 3,
		title: 'Production Accountant (Freelance)',
		location: ' Lagos, Nigeria',
	},
	{
		id: 4,
		title: 'Senior Business Development Director - Integrated & Experiential Marketing',
		location: ' Lagos, Nigeria',
	},
	{
		id: 5,
		title: 'Marketing Director (6 Months freelance contract)',
		location: 'Lagos, Nigeria',
	},
	{
		id: 6,
		title: 'Resource and Operations Assistant',
		location: 'Accra, Ghana',
	},
	{
		id: 7,
		title: 'Production Accountant (Freelance)',
		location: ' Lagos, Nigeria',
	},
	{
		id: 8,
		title: 'Senior Business Development Director - Integrated & Experiential Marketing',
		location: ' Lagos, Nigeria',
	},
]

export const job_benefits = [
	{
		id: 1,
		title: 'After School Club',
		para: 'Learn new skills and stretch your talents after hours.',
		image: '/Careers/afterschool_icon.png',
	},
	{
		id: 2,
		title: 'IDH Talks',
		para: 'Brilliant people come to Ideas House to do brilliant talks. And lunch is free',
		image: '/Careers/IDHtalks_icon.png',
	},
	{
		id: 3,
		title: 'Health and Wellbeing',
		para: 'Gym deals, onsite GP, hobby fund, carpool and plenty more',
		image: '/Careers/health_icon.png',
	},
	{
		id: 4,
		title: 'Pension Plans and Matching',
		para: 'We offer a generous pension scheme and an onsite financial advisor',
		image: '/Careers/pension-plan_icon.png',
	},
	{
		id: 5,
		title: 'Flexible Working',
		para: 'Whether you’re a night owl, an early bird or sometimes prefer to work from the nest, that’s fine by us.',
		image: '/Careers/flexible_working_icon.png',
	},
	{
		id: 6,
		title: 'Development funds',
		para: 'Budget for training and 14 hours per quarter for your personal development.',
		image: '/Careers/devfunds_icon.png',
	},
]
