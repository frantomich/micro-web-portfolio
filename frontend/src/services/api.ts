import axios from 'axios';

const server = 'http://localhost:8080'

const api = axios.create({
    baseURL: server
})

export default api