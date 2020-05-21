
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
    backgroundColor: "#E1E8ED"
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
  },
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

const yearOptions = [
  { year: "2020" }
]

const monthOptions = [
  { month: "Jan" },
  { month: "Feb" },
  { month: "Mar" },
  { month: "Apr" },
  { month: "May" },
  { month: "Jun" },
  { month: "Jul" },
  { month: "Aug" },
  { month: "Sep" },
  { month: "Oct" },
  { month: "Nov" },
  { month: "Dec" }
]

// Template data for variable data, good for debugging
const deta = [
  {
    "id": "Trump",
    "color": "hsl(60, 70%, 50%)",
    "data": [
      {
        "x": "01",
        "y": 0.44
      },
      {
        "x": "04",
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

const undefTweet =
{
  "id": "No Topic",
  "color": "hsl(106, 70%, 50%)",
  "data": [
    {
      "x": "No Data for that Period",
      "y": 0
    }
  ]
}

const undefTweet2 =
{
  "id": "No 2nd Topic",
  "color": "hsl(106, 70%, 50%)",
  "data": [
    {
      "x": "No Data for that Period",
      "y": 0
    }
  ]
}

// d2 is the entire data for second
function arrContains(d2, di) {
  for (let i = 0; i < d2.length; i++) {
    if (d2[i].x == di.x) {
      return true;
    }
  }
  return false;
}

function arr2Contains(d2, di) {
  for (let i = 0; i < d2.length; i++) {
    if (d2[i] == di) {
      return true;
    }
  }
  return false;
}


function Monthly() {

  const classes = useStyles();
  const history = useHistory();

  const [isLoaded, setLoaded] = useState(true);
  const [isBLoaded, setBLoaded] = useState(true);
  const [error, setError] = useState(null);
  const [errorB, setBError] = useState(null);
  const [tweets, setTweets] = useState(defTweet);
  const [tweetsB, setBTweets] = useState(defTweet2);

  const [undefFlag, setUndefFlag] = useState(false);
  const [undefFlag2, setUndefFlag2] = useState(true);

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
      month: "",
    }
  })

  const onSubmit = data => console.log(data);

  const handleBack = () => {
    history.push("/")
  }

  const handleSearch = () => {
    // console.log(typeof getValues().topicB)
    if (getValues().topicB == "") {
      setCompFlag(false);
      setUndefFlag2(false);
    }
    else {
      setCompFlag(true);
      setUndefFlag2(true);
    }

    setTweets(defTweet);
    setBTweets(defTweet2);
    if (getValues().topic !== "" &&
      // getValues().topicB !== "" && // removing this condition because you can compare with nothing for isolated graph
      getValues().year !== "" && getValues().month !== "") {

      setLoaded(false);

      apiService.getTweetsTopicMonth(getValues().topic.replace(/\s/g, ""), getValues().year, getValues().month)
        .then(res => {
          const senti = res.data['sentiments'];
          // console.log(senti)
          //we will also be able to collect tweet count here too if needed
          console.log(typeof senti[0])
          let dater;
          if (senti[0] !== undefined) {
            setUndefFlag(false);
            let newData = [];
            for (let i = 0; i < senti.length; i++) {
              newData[i] = { "x": senti[i].day, "y": senti[i].sentiment };
            }
            dater =
            {
              "id": getValues().topic,
              "color": "hsl(161, 70%, 50%)",
              "data": newData
            }
          }
          // is undefined, no data
          else {
            dater = undefTweet;
            setUndefFlag(true);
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
    if (getValues().topicB !== "" && getValues().year !== "" && getValues().month !== "") {

      setBLoaded(false);
      // For yearly, you will need to do an API call for each one Lets do one at a time
      apiService.getTweetsTopicMonth(getValues().topicB.replace(/\s/g, ""), getValues().year, getValues().month)
        .then(res => {
          const senti = res.data['sentiments'];
          console.log(senti)
          //we will also be able to collect tweet count here too if needed
          let daterB;
          if (senti[0] !== undefined) {
            setUndefFlag2(false);
            let newDataB = [];
            for (let i = 0; i < senti.length; i++) {
              newDataB[i] = { "x": senti[i].day, "y": senti[i].sentiment };
            }

            daterB =

            {
              "id": getValues().topicB,
              "color": "hsl(106, 70%, 50%)",
              "data": newDataB
            }
          }
          // is undef, no data
          else {
            daterB = undefTweet2
            setUndefFlag2(true);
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
          Monthly Trends by Day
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
          legend: 'Days',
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
        colors={{ scheme: 'paired' }}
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

  //let results = <Typography variant="h6" className={classes.title}> Results Below </Typography>
  let results;

  if(undefFlag && undefFlag2) {
    results = <Typography variant="h6" className={classes.title}> No Data Found for Both Searches </Typography>
  }
  else if(undefFlag) {
    results = <Typography variant="h6" className={classes.title}> No Data Found for Topic 1 </Typography>
  }

  if (!compFlag) {
    finalLine = lineGraph(soloData);
    console.log("solo");
  }
  else {
    console.log("Two Items in")
    console.log(compData);

    let t1 = compData[0];
    let t2 = compData[1];

    let d1 = t1.data;
    let d2 = t2.data;

    console.log("^^^^^Data^^^^^^")
    console.log(d1);
    console.log(d2)
    console.log("^^^^^^Data^^^^^")

    let arr = [];

    for (let i = 0; i < d1.length; i++) {
      if (arrContains(d2, d1[i])) {
        arr.push(d1[i].x);
      }
    }

    console.log("array values");
    console.log(arr);

    let dataOne = d1;
    let dataTwo = d2;

    console.log("OneTwo")
    console.log(dataOne);
    console.log(dataTwo);

    let newOne = [];
    let newTwo = [];

    // console.log(dataOne);

    for(let i = 0; i < dataOne.length; i++) {
      if(arr2Contains(arr, dataOne[i].x)) {
        let tempAdd = {
          "x": "wait...",
          "y": "wait..."
        }
        console.log("looper")
        console.log(dataOne[i])

        tempAdd.x = dataOne[i].x;
        tempAdd.y = dataOne[i].y;
        newOne.push(tempAdd);
      }
    }

    console.log("LLLLL")
    console.log(newOne)
    console.log("LLLLL")

    for(let i = 0; i < dataTwo.length; i++) {
      if(arr2Contains(arr, dataTwo[i].x)) {
        let tempAdd = {
          "x": "wait...",
          "y": "wait..."
        }

        tempAdd.x = dataTwo[i].x;
        tempAdd.y = dataTwo[i].y;
        newTwo.push(tempAdd);
      }
    }

    console.log("FFFFF")
    console.log(newTwo)
    console.log("FFFFF")

    let dataA = {
      "id": getValues().topic,
      "color": "hsl(161, 70%, 50%)",
      "data": newOne
    }

    let dataB = {
      "id": getValues().topicB,
      "color": "hsl(106, 70%, 50%)",
      "data": newTwo
    }

    finalLine = lineGraph([dataA, dataB]);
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
            options={topicOptions}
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
          <Autocomplete
            id="month-box"
            options={monthOptions}
            getOptionLabel={(option) => option.month}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                id="outlined-basic"
                label="Month"
                variant="outlined"
                type="text"
                name="month"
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
        {results}
        <Container className={classes.content2}>
          {finalLine}
        </Container>
        <main className={classes.content}>
        </main>
      </div>

    );
  }
}

export default Monthly;