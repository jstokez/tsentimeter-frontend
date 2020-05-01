import React, { useState, useEffect } from 'react';
import { Container, Row, } from 'reactstrap';
import { TwitterTweetEmbed } from 'react-twitter-embed';
import ApiService from '../../../api/ApiService';
// import Dashboard from './Dashboard'
// second step will be to bring dashboard in

const apiService = new ApiService();

function App() {
    const [isLoaded, setLoaded] = useState(false);
    const [bidenTweet, setBidenTweet] = useState('');
    const [error, setError] = useState(null);

    // Get Request : Return a single Tweet of topic - "Biden"
    useEffect(() => {
        apiService.getTweetsByTopic("Biden")
            .then(res => res.json())
            .then(data => {
                setBidenTweet(data);
                setLoaded(true);
                setError(null);
            })
            .catch(error => {
                setLoaded(true);
                setError(error);
            });
    }, []);

    console.log(bidenTweet);
    if (error) {
        return <div>Error: {error.message}</div>
    } else if (!isLoaded) {
        return <div>Loading...</div>
    } else {
        return (
            <div>
                <h1>
                    Deep Sad 2.0
                </h1>
                <Container>
                    <TwitterTweetEmbed tweetId={bidenTweet.tweet_id} />
                </Container>
            </div>
        );
    }
}

export default App;
