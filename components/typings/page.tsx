export interface Brand {
	id: number
	name: string
	slug: string
	description: string | null
	brand_image: string
	created_at: string
	updated_at: string
	status: number
}

export interface BrandPagination {
	current_page: number
	data: Brand[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: { url: string; label: string; active: boolean }[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
export interface CaseStudyData {
    brand: any
    video_url: string 
	about: string
	short_description: string
	brand_id: number
	brief: string | any
	caption: string
	created_at: string
	created_by: number
	document: string
	id: number
	is_featured: number
	last_edited_by: number | null
	location_id: number
	logo: string
	name: string
	outcome: string
	page_bg: string
	page_bg2: string
	project_id: number
	service_id: number
	slug: string
	solution: string
	status: number
	updated_at: string
}

export interface Service {
	id: number
	name: string
	slug: string
	description: string
	status: number
	image: string
	icon: string
}

export interface ServicePagination {
	current_page: number
	data: Service[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: { url: string; label: string; active: boolean }[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
export interface ProjectPagination {
	current_page: number
	data: ProjectProps[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: { url: string; label: string; active: boolean }[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
export interface LocationPagination {
	current_page: number
	data: LOCATIONPROPS[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: { url: string; label: string; active: boolean }[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
export interface Career {
	created_at: string // ISO 8601 date string
	created_by: number // User ID who created the job posting
	deadline: string // Deadline in a readable format (e.g., "3 Weeks")
	department: string // Department name
	description: string // Job description
	education_requirement: string // Required education level (e.g., "HND")
	employment_type: string // Type of employment (e.g., "Remote")
	experience_level: string // Experience level (e.g., "Entry Level")
	id: number // Unique ID for the job posting
	last_edited_by: number | null // User ID who last edited the posting, or null if not edited
	location_id: number // ID for the job location
	role: string // Job role/title (e.g., "IT Head")
	status: number // Status of the job posting (e.g., active/inactive represented by 1/0)
	title: string // Title of the job posting
	location: LOCATIONPROPS
}
export interface JobOpening {
	id: number
	title: string
	description: string
	role: string
	queryId?: any
	location_id: number
	department: string
	experience_level: string
	education_requirement: string
	employment_type: string
	deadline: string
	status: number
	created_at: string
	updated_at: string
	created_by: number
	last_edited_by: number | null
}

export interface CareerPagination {
	current_page: number
	data: Career[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: { url: string; label: string; active: boolean }[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
export type Blog = {
	author: string
	category_id: number
	content: string | any
	created_at: string // ISO 8601 format date string
	created_by: number
	featured_image: string
	id: number
	is_featured: number // This can be a boolean (true/false) or numeric (0/1) based on its usage
	last_edited_by: number | null // null if not edited, otherwise a number
	publication_date: string // ISO 8601 format date string
	slug: string
	status: number
	sub_title: string
	short_description: string
	title: string
	tags: any[]
	updated_at: string // ISO 8601 format date string
}
export type Award = {
	category_id: number
	created_at: string // ISO 8601 format date string
	created_by: number
	description: string
	id: number
	image: string
	is_featured: number // This can be a boolean (true/false) or numeric (0/1) based on its usage
	issuer: string
	last_edited_by: number | null // null if not edited, otherwise a number
	name: string
	slug: string
	status: number
	updated_at: string // ISO 8601 format date string
	year: string // Year in string format
}
export interface AwardsPagination {
	current_page: number
	data: Award[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: { url: string; label: string; active: boolean }[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
export interface BlogsPagination {
	current_page: number
	data: Blog[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: { url: string; label: string; active: boolean }[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
export interface LOCATIONPROPS {
	id: number
	name: string
	company_name: string
	address: string
	email: string
	lat: string
	lng: string
	phone_number: string
	slug: string
	created_at: string | null
	updated_at: string
	status: number
	created_by: number
	last_edited_by: number
}
export interface LOCATIONSTATEPROPS {
	id: number
	name: string
	company_name: string
	address: string
	email: string
	lat: string
	lng: string
	phone_number: string
	slug: string
	created_at: string | null
	updated_at: string
	status: number
	created_by: number
	last_edited_by: number
}
interface CaseStudy {
	id: number
	name: string
	slug: string
	logo: string
	page_bg: string
	page_bg2: string
	about: string
	brief: string
	video_url: string
	challenge: string
	approach: string
	outcome: string
	document: string
	caption: string
	brand_id: number
	project_id: number
	service_id: number
	location_id: number
	status: number
	is_featured: number
	created_by: number
	last_edited_by: number
	created_at: string
	updated_at: string
	brand: any
}

interface Image {
	id: number
	project_id: number
	image: string
	created_at: string
	updated_at: string
}

export interface SingleCaseStudyData {
	caseStudy: CaseStudy
	images: Image[]
}
export interface ProjectImage {
	id: number
	project_id: number
	image: string
	created_at: string
	updated_at: string
}
export type ProjectProps = {
	id: number
	name: string
	slug: string
	brand_id: number
	service_id: number
	description: string
	short_description: string
	thumb_image: string
	created_at: string
	created_by: number
	last_edited_by: number | null
	location_id: number
	project_images: ProjectImage[]
	status: number
	updated_at: string
	is_featured: number
	brand: any
}
interface Category {
	id: number
	name: string
	slug: string
	description: string | null
	type: string
	created_at: string
	updated_at: string
}

interface Tag {
	id: number
	name: string
}

interface PaginationLink {
	url: string | null
	label: string
	active: boolean
}

export interface PaginationBlogData {
	current_page: number
	data: Blog[]
	first_page_url: string
	from: number
	last_page: number
	last_page_url: string
	links: PaginationLink[]
	next_page_url: string | null
	path: string
	per_page: number
	prev_page_url: string | null
	to: number
	total: number
}
