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
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import StartPage from '../Home/StartPage';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { useForm } from 'react-hook-form';
import { DevTool } from 'react-hook-form-devtools'
import Container from '@material-ui/core/Container';
import { ResponsiveLine } from '@nivo/line';
import TrendingUpIcon from '@material-ui/icons/TrendingUp';
const apiService = new ApiService();

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
  },
  toolbar: {
    paddingRight: 24, // keep right padding when drawer closed
    backgroundColor: "#fff",
    color: "rgb(29, 161, 242)"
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
    // backgroundColor: "#E1E8ED",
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
  content2: {
    //height: '100%',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 5,
    height: '56vh',
    overflow: 'visible',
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
  { topic: "Tesla" },
  { topic: "Quarantine" },
  { topic: "China" },
  { topic: "CNN" },
  { topic: "Fox News" },
  { topic: "Elon Musk" },
  { topic: "Tesla" },
  { topic: "Amazon" }
]

const topicBOptions = [
  { topic: "Trump" },
  { topic: "Biden" },
  { topic: "Tesla" },
  { topic: "Quarantine" },
  { topic: "China" },
  { topic: "CNN" },
  { topic: "Fox News" },
  { topic: "Elon Musk" },
  { topic: "Tesla" },
  { topic: "Amazon" }
]

const yearOptions = [
  { year: "2020" }
]

// Template data for variable data, good for debugging
const deta = [
  {
    "id": "Trump",
    "color": "hsl(60, 70%, 50%)",
    "data": [
      {
        "x": "Apr",
        "y": 0.44
      },
      {
        "x": "May",
        "y": 0.66
      }
    ]
  },
  {
    "id": "france",
    "color": "hsl(169, 70%, 50%)",
    "data": [
      {
        "x": "others",
        "y": 231
      }
    ]
  }
]


const defTweet =
{
  "id": "Waiting...",
  "color": "hsl(161, 70%, 50%)",
  "data": [
    {
      "x": "Waiting...",
      "y": 0
    }
  ]
}

const defTweet2 =
{
  "id": "Waiting..",
  "color": "hsl(106, 70%, 50%)",
  "data": [
    {
      "x": "Waiting...",
      "y": 0
    }
  ]
}


function Yearly() {

  const classes = useStyles();
  const history = useHistory();

  const [isLoaded, setLoaded] = useState(true);
  const [isBLoaded, setBLoaded] = useState(true);
  const [error, setError] = useState(null);
  const [errorB, setBError] = useState(null);
  const [tweets, setTweets] = useState(defTweet);
  const [tweetsB, setBTweets] = useState(defTweet2);

  const [compFlag, setCompFlag] = useState(false);

  const compData = [tweets, tweetsB];
  const soloData = [tweets];

  //remove handleSubmit
  const { register, handleSubmit, errors, reset, control, getValues } = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: {
      topic: "",
      topicB: "",
      year: "",
    }
  })
  

  const onSubmit = data => console.log(data);

  const handleBack = () => {
    history.push("/")
  }

  const handleSearch = () => {
    console.log(typeof getValues().topicB)
    if (getValues().topicB == "") {
      setCompFlag(false);
    }
    else {
      setCompFlag(true);
    }

    setTweets(defTweet);
    setBTweets(defTweet2);
    if (getValues().topic !== "" &&
      // getValues().topicB !== "" && // removing this condition because you can compare with nothing for isolated graph
      getValues().year !== "") {

      setLoaded(false);
      // For yearly, you will need to do an API call for each one Lets do one at a time
      apiService.getTweetsTopicYear(getValues().topic.replace(/\s/g, ""), getValues().year)
        .then(res => {
          const senti = res.data['sentiments'];
          //we will also be able to collect tweet count here too if needed
          let newData = [];
          for (let i = 0; i < senti.length; i++) {
            newData[i] = { "x": senti[i].month, "y": senti[i].sentiment };
          }

          let dater =

          {
            "id": getValues().topic,
            "color": "hsl(161, 70%, 50%)",
            "data": newData
          }


          // console.log(dater)
          setTweets(dater);
          setLoaded(true);
          setError(null);
        })
        .catch(error => {
          setLoaded(true);
          setError(error);
        })
    }
    // This is for handling the additional topic if wanted (not required)
    if (getValues().topicB !== "" && getValues().year !== "") {

      setBLoaded(false);
      // For yearly, you will need to do an API call for each one Lets do one at a time
      apiService.getTweetsTopicYear(getValues().topicB.replace(/\s/g, ""), getValues().year)
        .then(res => {
          const senti = res.data['sentiments'];
          //we will also be able to collect tweet count here too if needed
          let newDataB = [];
          for (let i = 0; i < senti.length; i++) {
            newDataB[i] = { "x": senti[i].month, "y": senti[i].sentiment };
          }

          let daterB =

          {
            "id": getValues().topicB,
            "color": "hsl(106, 70%, 50%)",
            "data": newDataB
          }

          //  console.log(daterB)
          setBTweets(daterB);
          setBLoaded(true);
          setBError(null);
        })
        .catch(error => {
          setBLoaded(true);
          setBError(error);
        })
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
          Yearly Trends by Month
        </Typography>
      </Toolbar>
    </AppBar>
  )

  function lineGraph(data) {
    return (
      <ResponsiveLine
        data={data}
        margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        xScale={{ type: 'point' }}
        yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: false, reverse: false }}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          orient: 'bottom',
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Months',
          legendOffset: 36,
          legendPosition: 'middle'
        }}
        axisLeft={{
          orient: 'left',
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          legend: 'Average Sentiment',
          legendOffset: -55,
          legendPosition: 'middle'
        }}
        colors={{ scheme: 'nivo' }}
        pointSize={10}
        pointColor={{ theme: 'background' }}
        pointBorderWidth={2}
        pointBorderColor={{ from: 'serieColor' }}
        pointLabel="y"
        pointLabelYOffset={-12}
        useMesh={true}
        legends={[
          {
            anchor: 'bottom-right',
            direction: 'column',
            justify: false,
            translateX: 100,
            translateY: 0,
            itemsSpacing: 0,
            itemDirection: 'left-to-right',
            itemWidth: 80,
            itemHeight: 20,
            itemOpacity: 0.75,
            symbolSize: 12,
            symbolShape: 'circle',
            symbolBorderColor: 'rgba(0, 0, 0, .5)',
            effects: [
              {
                on: 'hover',
                style: {
                  itemBackground: 'rgba(0, 0, 0, .03)',
                  itemOpacity: 1
                }
              }
            ]
          }
        ]}
      />
    );
  }



  const spacer = <p className={classes.appBarSpacer}></p>

  let finalLine;

  if(!compFlag) {
    finalLine = lineGraph(soloData);
    console.log("solo");
  }
  else {
    finalLine = lineGraph(compData);
    console.log("comp");
  }

  if (error) {
    return <div> {navbar} {spacer} Error: {error.message}</div>
  }

  if (errorB) {
    return <div> {navbar} {spacer} Error: {error.message} </div>
  }

  else {
    return (
      <div className={classes.content}>
        {navbar}
        {spacer}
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
                label="Topic"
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
            id="topicB-box"
            options={topicBOptions}
            getOptionLabel={(option) => option.topic}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                label="Topic for Comparison (Optional)"
                variant="outlined"
                type="text"
                name="topicB"
                error={!!errors.topicB}
                inputRef={register({ required: false })}
              />
            }
          />
          <br />
          <Autocomplete
            id="year-box"
            options={yearOptions}
            getOptionLabel={(option) => option.year}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                id="outlined-basic"
                label="Year"
                variant="outlined"
                type="text"
                name="year"
                style={{ width: 300 }}
                error={!!errors.year}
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
            disabled={!isLoaded || !isBLoaded}
            onClick={handleSearch}
          >
            <TrendingUpIcon fontSize="large" />
          </IconButton>
        </form>
        <br />
        <Container className={classes.content2}>
          {finalLine}
        </Container>
        <main className={classes.content}>
        </main>
      </div>

    );
  }
}

export default Yearly;
