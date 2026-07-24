import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: 'https://ideashouse.africa',
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 1,
		},
		{
			url: 'https://ideashouse.africa/about-us',
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.9,
		},
		{
			url: 'https://ideashouse.africa/services',
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.8,
		},
		{
			url: 'https://ideashouse.africa/case-studies',
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.7,
		},
		{
			url: 'https://ideashouse.africa/portfolio/projects',
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.6,
		},
		{
			url: 'https://ideashouse.africa/blogs',
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.5,
		},
		{
			url: 'https://ideashouse.africa/contact',
			lastModified: new Date(),
			changeFrequency: 'yearly',
			priority: 0.4,
		},
	]
}
