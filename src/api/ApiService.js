import axios from "axios";

axios.defaults.baseURL = "https://tsentimeter-backend.herokuapp.com/"
//axios.defaults.baseURL = "http://127.0.0.1:5000/"

export default class ApiService {
    constructor () {}

    // This end point returns Hello World as a test for connection
    getTest() {
        return axios.get(`/api`)
    }

    // This end point returns monthly sentiments for the year
    getTweetsTopicYear(topic, year) {
        return axios.get(`/api/topic/${topic}/date/${year}`)
    }

    // This end point returns the daily sentiment in a month
    getTweetsTopicMonth(topic, year, month) {
        return axios.get(`/api/topic/${topic}/date/${year}/${month}`)
    }

    // This end point returns the hourly sentiment in a day
    getTweetsTopicDay(topic, year, month, day) {
        return axios.get(`/api/topic/${topic}/date/${year}/${month}/${day}`)
    }

    // This end point returns count amount of tweets for a given topic and sentiment
    getTweetsTopicSentimentCount(topic, sentiment, count) {
        return axios.get(`/api/topic/${topic}/sentiment/${sentiment}/${count}`)
    }

    // This end point returns one tweet for one topic
    getTweetsTopic(topic) {
        return axios.get(`/api/tweets/topic/${topic}`)
    }
}