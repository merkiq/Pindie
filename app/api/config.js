export const BASE_URL =
	process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

export const endpoints = {
	games: `${BASE_URL}/games`,
	auth: `${BASE_URL}/auth/login`,
	me: `${BASE_URL}/me`,
}



