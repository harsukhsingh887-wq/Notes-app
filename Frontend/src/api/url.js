import axios from "axios";

const BACKEND_URL = axios.create({
    baseURL:"https://notes-app-backend-u2h3.onrender.com"
})

export default BACKEND_URL