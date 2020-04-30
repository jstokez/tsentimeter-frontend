import axios from "axios";

// axios.defaults.baseURL = "https://tsentimeter-backend.herokuapp.com/"
axios.defaults.baseURL = "http://127.0.0.1:5000/"

export default class ApiService {
    constructor () {}

    getTweets() {
        return axios.get("/tweets")
    }

    getTweetsByTopic(topic) {
        return axios.get(`/tweets/topic/${topic}`)
    }
}