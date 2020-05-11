import React, { useState, useEffect } from 'react';
import { TwitterTweetEmbed } from 'react-twitter-embed';
import ApiService from '../../../api/ApiService';

import clsx from 'clsx';
import { makeStyles } from '@material-ui/core/styles';

import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';

import IconButton from '@material-ui/core/IconButton';

import twit from '../Dash/twittrends_icon.png';
import { useHistory } from 'react-router-dom';

import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import StartPage from '../Home/StartPage';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';

const apiService = new ApiService();
const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
    root: {
        display: 'flex',
    },
    toolbar: {
        paddingRight: 24, // keep right padding when drawer closed
    },
    appBar: {
        zIndex: theme.zIndex.drawer + 1,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
    },
    menuButton: {
        marginRight: 36,
    },
    appBarSpacer: theme.mixins.toolbar,
    content: {
        flexGrow: 1,
        height: '55vh',
        overflow: 'visible',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    contentHead: {
        height: '12vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
}));

function App() {
    const classes = useStyles();
    const [isLoaded, setLoaded] = useState(false);
    const [bidenTweet, setBidenTweet] = useState('');
    const [error, setError] = useState(null);
    const history = useHistory();

    const [isTestLoaded, setTestLoaded] = useState(false);
    const [testTweet, setTestTweet] = useState(['Test1', 'Test2']);
    const [testError, setTestError] = useState(null);


    const handleBack = () => {
        history.push("/")
    }

    // Get Request : Return a single Tweet of topic - "Biden"
    useEffect(() => {
        apiService.getTweetsTopic("Biden")
            .then(res => {
                setBidenTweet(res.data);
                setLoaded(true);
                setError(null);
            })
            .catch(error => {
                setLoaded(true);
                setError(error);
            });
    }, []);

    useEffect(() => {
        apiService.getTweetsTopicSentimentCount('Biden', 1, 10)
            .then(res => {
                const bet = res.data['tweet_ids'];
                setTestTweet(bet);
                setTestLoaded(true);
                setTestError(null);
            })
            .catch(error => {
                setTestLoaded(true);
                setTestError(testError);
            })
    })

    console.log(bidenTweet);

    const navbar = (
        <AppBar className={clsx(classes.appBar)}>
            <Toolbar className={classes.toolbar}>
                <IconButton onClick={handleBack} edge="start" className={classes.menuButton} color="inherit" aria-label="menu">
                    <ArrowBackIosIcon />
                </IconButton>
                <IconButton onClick={handleBack} edge="start" className={classes.menuButton} color="inherit" aria-label="menu">
                    <img
                        src={twit}
                        height="52"
                        width="52"
                    />
                </IconButton>
            </Toolbar>
        </AppBar>
    )

    const spacer = <p className={classes.appBarSpacer}></p>

    if (error) {
        return <div> {navbar} {spacer} Error: {error.message}</div>
    } else if (!isLoaded) {
        return <div> {navbar} {spacer} Loading...</div>
    } else {
        return (
            <div >
                {navbar}
                {spacer}
                <h1>
                    Deep Sad 3.0
                </h1>
                {spacer}
                <h4>We are currently working on the About Page. Here's a random tweet about Biden instead!</h4>
                {spacer}
                <main className={classes.content}>
                    <TwitterTweetEmbed tweetId={bidenTweet.tweet_id} />
                </main>
                {/* <p> This is a test {testTweet.map((item, i) =>
                    <TwitterTweetEmbed key={i} tweetId={item} />)}
                </p> */}
            </div>
        );
    }
}

export default App;
