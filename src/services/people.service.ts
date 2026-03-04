import tmdbClient from "../lib/http"

export const popularPeopleApi = async (page: number = 1) => {
  return await tmdbClient.get(`/person/popular?page=${page}`).then(res => res.data)
}

export const trendingPeopleApi = async (page: number = 1) => {
  return await tmdbClient.get(`/trending/person/week?page=${page}`).then(res => res.data)
}

export const personDetailsApi = async (personId: number) => {
  return await tmdbClient.get(`/person/${personId}`).then(res => res.data)
}
