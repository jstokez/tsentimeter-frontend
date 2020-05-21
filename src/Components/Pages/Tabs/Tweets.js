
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
    backgroundColor: "#fff",
    color:"rgb(29, 161, 242)"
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
    //height: '100%',
    display: 'flex',
    flexDirection: 'column',
    // flexGrow: 1,
    height: '140vh',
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
  ubuntuFont: {
    font: "400 25px/1.5 'Ubuntu', sans-serif",
    color: "rgb(29, 161, 242)"
  }
}));

const topicOptions = [
  { topic: "Trump" },
  { topic: "Biden" },
  { topic: "Quarantine" },
  { topic: "China" },
  { topic: "CNN" },
  { topic: "Fox News" },
  { topic: "Elon Musk" },
  { topic: "Blake Snell"}
]


const sentimentOptions = [
  { sentiment: "Positive" },
  { sentiment: "Negative" },
  { sentiment: "Neutral" }
]

const countOptions = [
  { count: "10" },
  { count: "25" },
  { count: "50" },
  { count: "75" },
  { count: "100" },
]

function Tweets() {

  const classes = useStyles();
  const history = useHistory();

  const [isLoaded, setLoaded] = useState(true);
  const [error, setError] = useState(null);
  const [tweets, setTweets] = useState(['', '']);

  //remove handleSubmit
  const { register, handleSubmit, errors, reset, control, getValues } = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      topic: "",
      sentiment: "",
      count: ""
    }
  })

  const onSubmit = data => console.log(data);

  const handleBack = () => {
    history.push("/")
  }

  // useEffect(() => {
  //   apiService.getTweetsTopicSentimentCount("Trump", 1, 10)
  //     .then(res => {
  //       const bet = res.data['sentiments'];
  //       setTweets(bet);
  //       setLoaded(true);
  //       setError(null);
  //     })
  //     .catch(error => {
  //       setLoaded(true);
  //       setError(error);
  //     })
  // })

  const handleSearch = () => {
    setTweets(["", ""])
    if (getValues().topic != "" &&
      getValues().sentiment != "" &&
      getValues().count != "") {

      setLoaded(false);

      let numSentiment;
      if (getValues().sentiment == 'Positive') {
        numSentiment = 1;
      }
      else if (getValues().sentiment == 'Negative') {
        numSentiment = 0;
      }
      else if (getValues().sentiment == 'Neutral') {
        numSentiment = 2;
      }
      apiService.getTweetsTopicSentimentCount(getValues().topic.replace(/\s/g, ""), numSentiment, getValues().count)
        .then(res => {
          const senti = res.data['sentiments'];
          setTweets(senti);
          setLoaded(true);
          setError(null);
        })
        .catch(error => {
          setLoaded(true);
          setError(error);
        })

      // {reset({
      //     topic: "",
      //     sentiment: "",
      //     count: ""
      // })
      // }
    }


  }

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
        <Typography variant="h6" className={classes.ubuntuFont}>
          Random Tweets
        </Typography>
      </Toolbar>
    </AppBar>
  )

  const spacer = <p className={classes.appBarSpacer}></p>

  // let outTweets;
  // if (clicked) {
  // outTweets =
  //   <main className={classes.content}> {tweets.map((item, i) =>
  //     <TwitterTweetEmbed key={i} tweetId={item.tweet_id} />)}
  //   </main>
  // }
  // else {
  //   outTweets = <main>shit</main>
  // }

  // var i;
  // for (i = 0; i < tweets.length; i++) {
  //   console.log(tweets[i]['tweet_id'])
  //   tweets[i]['tweet_id'] = String(tweets[i]['tweet_id']);
  //   console.log(typeof tweets[i]['tweet_id'])
  // }

  if (error) {
    return <div> {navbar} {spacer} Error: {error.message}</div>
  }
  //else if (!isLoaded) {
  //   return <div> {navbar} {spacer} Loading...</div> }
  else {
    return (
      <div className={classes.content}>
        {navbar}
        {spacer}
        {/* <DevTool control={control} /> */}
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
          <Autocomplete
            id="count-box"
            options={countOptions}
            getOptionLabel={(option) => option.count}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                id="outlined-basic"
                label="Tweet Count"
                variant="outlined"
                type="text"
                name="count"
                style={{ width: 300 }}
                error={!!errors.count}
                inputRef={register({ required: true })}
              />
            }
          />
          <br />
          <IconButton
            variant="contained"
            size="medium"
            color="primary"
            type="submit"
            disabled={!isLoaded}
            // disabled={!!errors.sentiment || !!errors.topic || !!errors.count || !isLoaded}
            onClick={handleSearch}
          > 
          <SearchIcon fontSize="large"/>
          </IconButton>
        </form>
        <br />
        <main className={classes.content}> {tweets.map((item, i) =>
          <TwitterTweetEmbed key={i} tweetId={item.tweet_id} />)}
        </main>
        {/* <div>{JSON.stringify(getValues())}</div> */}
      </div>

    );
  }
}

export default Tweets;