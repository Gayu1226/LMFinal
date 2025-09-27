// Replace baseURL with your backend URL when ready
import axios from 'axios'
const api = axios.create({ baseURL: 'http://localhost:4000/api' })

export async function login(email, password){
  // Replace with real API call
  // return api.post('/auth/login', { email, password })
  if(email && password){
    // mock user
    return { data: { id: 'user123', email, name: 'Demo User', token: 'demo-token' } }
  }
  throw new Error('Invalid credentials')
}

export async function register(name, email, password){
  // Replace with real API call
  // return api.post('/auth/register', { name, email, password })
  return { data: { id: 'user123', email, name } }
}

export async function fetchBuses(){ 
  // Replace with real API call to fetch live bus positions
  // return api.get('/buses')
  // Mock sample buses in Bengaluru area (lat, lng)
  return { data: [
    { id: 'B1', lat: 12.9716, lng: 77.5946 },
    { id: 'B2', lat: 12.9750, lng: 77.5900 },
    { id: 'B3', lat: 12.9680, lng: 77.6000 }
  ] }
}
