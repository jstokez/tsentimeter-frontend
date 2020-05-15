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

import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import { Grid, Container } from '@material-ui/core';

import TeamCard from "./TeamCard.js";

const apiService = new ApiService();
const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
    root: {
        flexGrow: 1,
        // backgroundColor: "#E1E8ED"
    },
    toolbar: {
        paddingRight: 24, // keep right padding when drawer closed
        backgroundColor: "#fff"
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
        color: "rgba(0, 0, 0, 0.54)"
    },
    appBarSpacer: theme.mixins.toolbar,
    content: {
        flexGrow: 1,
        height: '45vh',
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
    media: {
        height: 140,
      },
    card: {
        maxWidth: 345,
    },
    title: {
        color: "#1DA1F2",
        font: "400 55px/1.5 'Ubuntu', sans-serif",
        margin: "2.5%"
    },
    body: {
        marginLeft: "19%",
        marginRight: "19%",
        font: "400 20px/1.5 'Ubuntu', sans-serif",
        bottomMargin: "8%"
    }
}));

function AboutPage() {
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


    const teamInfo = [  {"Jacob Stokes": ["https://twitter.com/JacobStokes117", "https://www.linkedin.com/in/jacobtstokes/", "https://github.com/jstokez", "/images/jacob_square.jpg"]}, 
                        {"Andrew Annestrand": ["https://twitter.com/AAnnestrand", "https://www.linkedin.com/in/andrew-annestrand/", "https://github.com/aannestrand", "/images/andrew.JPG"]},
                        {"Yasira Younus": ["https://twitter.com/YasiraYounus", "https://www.linkedin.com/in/yasira-younus-121086185", "https://github.com/yasirayounus", "/images/yasira.png"]}, 
                        {"Gavin Andrews": ["", "", "", "/images/gavin.JPG"]}, 
                        {"Tyler Takeyama": ["", "https://www.linkedin.com/in/tyler-takeyama-a42a28172/", "https://github.com/up1007", "/images/tyler.jpg"]}
                     ] 

    const spacer = <p className={classes.appBarSpacer}></p>

    if (error) {
        return <div> {navbar} {spacer} Error: {error.message}</div>
    } else if (!isLoaded) {
        return <div> {navbar} {spacer} Loading...</div>
    } else {
        return (
            <div className={classes.root}>
                {navbar}
                {spacer}
                <h1 className={classes.title}>
                    About
                </h1>
                <p className={classes.body}>
                    This is a project created for the Data Science Principles course at The University of Texas at Austin in the 
                    Electrical and Computer Engineering department. When viewing the website, keep in mind a few things: Twitter's demographic
                    is not representative of the entire United States or world. Also, the live Twitter API is limited and causes randomness in data
                    collection, restricting us to 60 tweets per hour. Lastly, our machine learning model is not perfect and struggles with
                    understanding sarcasm. This can prove particularly difficult in analyzing the political sphere of Twitter. With that said,
                    we hope you enjoy our findings. Please reach out if you have any further questions.
                </p>

                <h1 className={classes.title}>
                    Team
                </h1>

                <Container style={{width:"50%"}}>
                    <Grid container>
                        <Grid container xs>
                            {teamInfo.slice(0,3).map((item, key) =>
                                <TeamCard info={item} />
                            )}      
                        </Grid>
                        <Grid container  >
                            {teamInfo.slice(3,5).map((item, key) =>
                                <TeamCard info={item} />
                            )}      
                        </Grid>
                    </Grid>
                </Container>

                {spacer}
            </div>
        );
    }
}

export default AboutPage;
