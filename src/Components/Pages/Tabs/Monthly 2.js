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
import { ResponsiveLine } from '@nivo/line';
import TrendingUpIcon from '@material-ui/icons/TrendingUp';
const apiService = new ApiService();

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

const topicBOptions = [
  { topic: "Trump" },
  { topic: "Biden" },
  { topic: "None" }
]

const rangeOptions = [
  { range: "Yearly" },
  { range: "Monthly" },
  { range: "Hourly" },
]

  // Template data for variable line graph
  const deta = [
    {
      "id": "japan",
      "color": "hsl(60, 70%, 50%)",
      "data": [
        {
          "x": "plane",
          "y": 147
        },
        {
          "x": "helicopter",
          "y": 69
        },
        {
          "x": "boat",
          "y": 23
        },
        {
          "x": "train",
          "y": 140
        },
        {
          "x": "subway",
          "y": 26
        },
        {
          "x": "bus",
          "y": 53
        },
        {
          "x": "car",
          "y": 30
        },
        {
          "x": "moto",
          "y": 239
        },
        {
          "x": "bicycle",
          "y": 196
        },
        {
          "x": "horse",
          "y": 106
        },
        {
          "x": "skateboard",
          "y": 262
        },
        {
          "x": "others",
          "y": 273
        }
      ]
    },
    {
      "id": "france",
      "color": "hsl(169, 70%, 50%)",
      "data": [
        {
          "x": "plane",
          "y": 280
        },
        {
          "x": "helicopter",
          "y": 234
        },
        {
          "x": "boat",
          "y": 71
        },
        {
          "x": "train",
          "y": 60
        },
        {
          "x": "subway",
          "y": 182
        },
        {
          "x": "bus",
          "y": 81
        },
        {
          "x": "car",
          "y": 65
        },
        {
          "x": "moto",
          "y": 189
        },
        {
          "x": "bicycle",
          "y": 147
        },
        {
          "x": "horse",
          "y": 96
        },
        {
          "x": "skateboard",
          "y": 297
        },
        {
          "x": "others",
          "y": 231
        }
      ]
    }
  ]

  const lineGraph =
    <ResponsiveLine
      data={deta}
      margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
      xScale={{ type: 'point' }}
      yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
      axisTop={null}
      axisRight={null}
      axisBottom={{
        orient: 'bottom',
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: 'transportation',
        legendOffset: 36,
        legendPosition: 'middle'
      }}
      axisLeft={{
        orient: 'left',
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: 'count',
        legendOffset: -40,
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

function Monthly() {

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
      topicB: "",
      range: "",
      year: "",
      month: "",
      day: ""
    }
  })

  const onSubmit = data => console.log(data);

  const handleBack = () => {
    history.push("/")
  }

  const handleSearch = () => {
    setTweets(["", ""])
    if (getValues().topic != "" &&
      // getValues().topicB != "" && // removing this condition because you can compare with nothing for isolated graph
      getValues().range != "") {

      setLoaded(false);
      // We will need 3 differnt API calls depending on the choice of user for yearly, monthly, daily
      // The yearly call only needs topic and year so we can handle that one first
      apiService.getTweetsTopicYear(getValues().topic, getValues().year)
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
        <Typography variant="h6" className={classes.title}>
          Monthly Trends
        </Typography>
      </Toolbar>
    </AppBar>
  )

  const spacer = <p className={classes.appBarSpacer}></p>

  if (error) {
    return <div> {navbar} {spacer} Error: {error.message}</div>
  }

  else {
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
            id="topicB-box"
            options={topicBOptions}
            getOptionLabel={(option) => option.topic}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                label="Select Topic for Comparison"
                variant="outlined"
                type="text"
                name="topicB"
                error={!!errors.topicB}
                inputRef={register({ required: true })}
              />
            }
          />
          <br />
          <Autocomplete
            id="range-box"
            options={rangeOptions}
            getOptionLabel={(option) => option.range}
            style={{ width: 300 }}
            renderInput={(params) =>
              <TextField {...params}
                id="outlined-basic"
                label="Select Range"
                variant="outlined"
                type="text"
                name="range"
                style={{ width: 300 }}
                error={!!errors.range}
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
            onClick={handleSearch}
          > 
          <TrendingUpIcon fontSize="large"/>
          </IconButton>
        </form>
        <br />
        {lineGraph}
        <main className={classes.content}>
        </main>
      </div>

    );
  }
}

export default Monthly;
