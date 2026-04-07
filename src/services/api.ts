import axios from 'axios'

export const BASE_API = {
  meditations: 'meditations',
}

export const http = axios.create({
  baseURL: 'http://localhost:3000/api/',
  timeout: 10000,
})
