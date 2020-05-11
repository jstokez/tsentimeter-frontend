import React, { useState, useEffect } from 'react';
import { TwitterTweetEmbed } from 'react-twitter-embed';
import ApiService from '../../../api/ApiService';
import IconButton from '@material-ui/core/IconButton';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/core/styles';

import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import twit from '../Dash/twittrends_icon.png';
import { useHistory } from 'react-router-dom';
import SearchIcon from '@material-ui/icons/Search';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import StartPage from '../Home/StartPage';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { useForm } from 'react-hook-form';
import { DevTool } from 'react-hook-form-devtools'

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
    //height: '100%',
    display: 'flex',
    flexDirection: 'column',
    // flexGrow: 1,
    height: '100vh',
    overflow: 'auto',
    // display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  contentHead: {
    height: '12vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

const topicOptions = [
  { topic: "Trump" },
  { topic: "Biden" }
]

const sentimentOptions = [
  { sentiment: "Positive" },
  { sentiment: "Negative" }
]

function Tweets() {

  const classes = useStyles();
  const history = useHistory();

  const [isLoaded, setLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [tweets, setTweets] = useState(['', '']);

  const { register, errors, handleSubmit, control, getValues } = useForm({
    // mode: 'onChange',
    // reValidateMode: 'onChange',
    defaultValues: {
      topic: "Trump",
      sentiment: "1",
      count: ""
    }
  })

  const onSubmit = data => console.log(data);

  const handleBack = () => {
    history.push("/")
  }

  useEffect(() => {
    apiService.getTweetsTopicSentimentCount('Biden', 1, 10)
      .then(res => {
        const bet = res.data['sentiments'];
        setTweets(bet);
        setLoaded(true);
        setError(null);
      })
      .catch(error => {
        setLoaded(true);
        setError(error);
      })
  })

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
        <Typography variant="h6" className={classes.title}>
          Real Tweets
        </Typography>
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
      <div className={classes.content}>
        {navbar}
        {spacer}
        <DevTool control={control} />
        <br />
        <form onSubmit={handleSubmit((onSubmit) => { })}>
          <Autocomplete
            id="topic-box"
            options={topicOptions}
            getOptionLabel={(option) => option.topic}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                label="Select Topic"
                variant="outlined"
                type="text"
                name="topic"
                error={!!errors.topic}
                inputRef={register({ required: true })}
              />
            }
          />
          <br />
          <Autocomplete
            id="sentiment-box"
            options={sentimentOptions}
            getOptionLabel={(option) => option.sentiment}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                label="Select Sentiment"
                variant="outlined"
                type="text"
                name="sentiment"
                error={!!errors.sentiment}
                inputRef={register({ required: true })}
              />
            }
          />
          <br />
          <TextField
            id="outlined-basic"
            label="Tweet Count"
            variant="outlined"
            type="number"
            name="count"
            style={{ width: 300 }}
            error={!!errors.count}
            inputRef={register({ required: true })}
          />
          <br/>
          <IconButton
            variant="contained"
            size="large"
            color="primary"
            disabled={!!errors.sentiment || !!errors.topic || !!errors.count}
          >
            <SearchIcon/>
          </IconButton>
        </form>
        <br />
        <main className={classes.content}> {tweets.map((item, i) =>
          <TwitterTweetEmbed key={i} tweetId={item.tweet_id} />)}
        </main>
        <div>{JSON.stringify(getValues())}</div>
      </div>

    );
  }
}

export default Tweets;
