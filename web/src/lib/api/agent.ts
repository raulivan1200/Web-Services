import axios from 'axios'
import { store } from '../stores/store'

const rawDelay = import.meta.env.VITE_API_DELAY_MS
const simulatedDelay = rawDelay !== undefined ? Number(rawDelay) : 1000

const sleep = (delay: number) => {
  if (delay <= 0) return Promise.resolve()
  return new Promise((resolve) => {
    setTimeout(resolve, delay)
  })
}

const agent = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ??
    import.meta.env.VITE_API_BASE_URL ??
    'https://localhost:5001/api/v1',
})

agent.interceptors.request.use(
  (config) => {
    store.uiStore.setLoading(true)
    return config
  },
  (error) => {
    store.uiStore.setLoading(false)
    return Promise.reject(error)
  },
)

agent.interceptors.response.use(
  async (response) => {
    try {
      if (simulatedDelay > 0) {
        await sleep(simulatedDelay)
      }
      return response
    } catch (error) {
      console.log(error)
      return Promise.reject(error)
    } finally {
      store.uiStore.setLoading(false)
    }
  },
  async (error) => {
    try {
      if (simulatedDelay > 0) {
        await sleep(simulatedDelay)
      }
      return await Promise.reject(error)
    } finally {
      store.uiStore.setLoading(false)
    }
  },
)

export default agent
