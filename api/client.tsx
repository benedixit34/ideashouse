import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'

export const config = {
	// Live API
	baseURL: 'https://api.auralounge.com.ng/api/',
	imageURL: 'https://api.auralounge.com.ng/',

	// Local backend (for development)
	// baseURL: 'http://localhost:3000/api/',
	// imageURL: 'http://localhost:3000/',
}

/**
 * How long a successful GET response stays cached, in milliseconds.
 * Override with NEXT_PUBLIC_API_CACHE_TTL_MS (set it to 0 to disable).
 * Can also be overridden per request: client.get(url, cfg, { ttl: 10000 })
 */
const DEFAULT_CACHE_TTL = Number(
	process.env.NEXT_PUBLIC_API_CACHE_TTL_MS ?? 5 * 60 * 1000
)

interface CacheEntry {
	expiresAt: number
	response: Promise<AxiosResponse<any>>
}

const cache = new Map<string, CacheEntry>()

const isServer = typeof window === 'undefined'

const http = axios.create({
	baseURL: config.baseURL,

	timeout: 100000,
	//   withCredentials: true,
	// Cloudflare Workers have no XHR. Forcing the fetch adapter on the server
	// stops axios from pulling in the Node http adapter (and its built-ins).
	adapter: isServer ? 'fetch' : undefined,
	headers: {
		common: {
			Accept: '*/*',
			'Content-Type': 'application/json',
		},
	},
})

http.interceptors.response.use(undefined, function (error) {
	if (error.response && error.response.status === 401) {
		console.error(
			'Received a 401 Unauthorized error:',
			error.response.data
		)

		return Promise.reject(error)
	}

	return Promise.reject(error)
})

/**
 * Drop cached responses. Pass a URL fragment to only clear matching entries,
 * e.g. clearCache('/services').
 */
export const clearCache = (fragment?: string) => {
	if (!fragment) {
		cache.clear()
		return
	}

	for (const key of Array.from(cache.keys())) {
		if (key.includes(fragment)) cache.delete(key)
	}
}

const requestKey = (url: string, requestConfig?: AxiosRequestConfig) => {
	const params = requestConfig?.params
		? JSON.stringify(requestConfig.params)
		: ''

	return `${requestConfig?.baseURL ?? config.baseURL}${url}${params}`
}

async function get<T = any>(
	url: string,
	requestConfig?: AxiosRequestConfig,
	cacheOptions: { ttl?: number; force?: boolean } = {}
): Promise<AxiosResponse<T>> {
	const key = requestKey(url, requestConfig)
	const now = Date.now()
	const ttl = cacheOptions.ttl ?? DEFAULT_CACHE_TTL
	const cached = cache.get(key)

	if (!cacheOptions.force && cached && cached.expiresAt > now) {
		return cached.response
	}

	const response = http.get<T>(url, requestConfig)

	// Cache the promise so identical parallel requests share one network call.
	if (ttl > 0) {
		cache.set(key, { expiresAt: now + ttl, response })
	}

	try {
		return await response
	} catch (error) {
		// Never keep failed requests around.
		cache.delete(key)
		throw error
	}
}

/**
 * Mutations invalidate the cache so the next GET returns fresh data.
 */
const mutation =
	(method: 'post' | 'put' | 'patch' | 'delete') =>
	async <T = any>(
		url: string,
		data?: any,
		requestConfig?: AxiosRequestConfig
	): Promise<AxiosResponse<T>> => {
		const response = await http.request<T>({
			...requestConfig,
			method,
			url,
			data,
		})

		clearCache()

		return response
	}

const client = {
	get,
	post: mutation('post'),
	put: mutation('put'),
	patch: mutation('patch'),
	delete: mutation('delete'),
}

export default client
