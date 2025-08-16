import axios from "axios"

const URL = "https://api.openweathermap.org/data/2.5/weather"
const API_KEY = 'b0bfbd368f1e838c47d61b56d605edef'

export const weatherApi = async (query) => {
    const {data} = await axios.get(URL, {
        params: {
            q: query,
            units: "metric",
            appid: API_KEY 
        }
    })
    return data
}