import axios from 'axios'

const instance = axios.create({
    baseURL: process.env.LAST_FM_URL, // 'http://ws.audioscrobbler.com/2.0/'
    timeout: 10000,
})

// Attach API key and default params for every request
instance.interceptors.request.use((config) => {
    const apiKey = process.env.LAST_FM_API
    if (!apiKey) throw new Error('Missing LAST_FM_API in environment')
    config.params = {
        format: 'json',
        api_key: apiKey,
        ...(config.params || {}),
    }
    return config
})

export default instance