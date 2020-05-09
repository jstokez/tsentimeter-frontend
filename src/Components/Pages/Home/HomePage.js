import React from "react";
import { Container, Row, } from 'reactstrap';
import { TwitterTweetEmbed } from 'react-twitter-embed';
import ApiService from '../../../api/ApiService';

const apiService = new ApiService();

class HomePage extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            error: null,
            isLoaded: false, 
            tweet: null
        }
    }

    componentDidMount() {

        apiService.getTweetsByTopic("Biden")
        .then(res => {
            this.setState({
                tweet: res.data,
                isLoaded: true
            })
        })
        .catch(error => {
            this.setState({
              isLoaded: true,
              error
            });
          });

    }

    render() {

        const {error, isLoaded, tweet } = this.state;
        console.log(tweet)
        if (error) {
            return <div>Error: {error.message}</div>
        } else if (!isLoaded) {
            return <div>Loading...</div>
        } else {
            return (
                <div>
                    <h1>
                        Deep Sad 1.0
                    </h1>
                    <Container>
                       <TwitterTweetEmbed tweetId={tweet.tweet_id}/>
                    </Container>
                </div>

            )
        }
    }
}

export default HomePage;

