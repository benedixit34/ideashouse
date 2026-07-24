import axios from 'axios'

export const config = {
	//   baseURL: "http://64.23.138.47/api/",
	baseURL: 'http://localhost:3000/api/',
	imageURL: 'http://localhost:3000/',

	//   imageURL: "http://64.23.138.47/",
	//   baseURL: "http://localhost:8000/api/v1",
}
const client = axios.create({
	baseURL: config.baseURL,

	timeout: 100000,
	//   withCredentials: true,
	headers: {
		common: {
			Accept: '*/*',
			'Content-Type': 'application/json',
		},
	},
})

client.interceptors.response.use(
	function (response) {
		return response
	},
	function (error) {
		if (error.response && error.response.status === 401) {
			console.error(
				'Received a 422 Unprocessable Entity error:',
				error.response.data
			)

			return Promise.reject(error)
		} else {
		}

		return Promise.reject(error)
	}
)

export default client
