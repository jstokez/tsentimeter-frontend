import React, { useState, useEffect, useRef } from 'react';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';
import Drawer from '@material-ui/core/Drawer';
import Box from '@material-ui/core/Box';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import List from '@material-ui/core/List';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import IconButton from '@material-ui/core/IconButton';
import Badge from '@material-ui/core/Badge';
import Container from '@material-ui/core/Container';
import Grid from '@material-ui/core/Grid';
import Paper from '@material-ui/core/Paper';
import Link from '@material-ui/core/Link';
import MenuIcon from '@material-ui/icons/Menu';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import NotificationsIcon from '@material-ui/icons/Notifications';
import TabList from './TabList';
import InfoOutlinedIcon from '@material-ui/icons/InfoOutlined';
import Button from '@material-ui/core/Button';
import twit from './twittrends_icon.png';
import { useHistory } from 'react-router-dom';
import { ResponsiveLine } from '@nivo/line';
import Card from '@material-ui/core/Card';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import Tweets from '../Tabs/Tweets.js'
import Daily from '../Tabs/Daily.js'
import Monthly from '../Tabs/Monthly.js'
import Yearly from '../Tabs/Yearly.js'

import { BrowserRouter as Router, Switch, Route } from "react-router-dom";


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLaptopCode, faChartLine, faWindowRestore } from '@fortawesome/free-solid-svg-icons'

function Copyright() {
  return (
    <Typography variant="body2" color="textSecondary" align="center">
      {'Copyright © '}
      <Link color="inherit" href="https://material-ui.com/">
        TwitTrends
      </Link>{' '}
      {new Date().getFullYear()}
    </Typography>
  );
}

const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
  },
  toolbar: {
    paddingRight: 24, // keep right padding when drawer closed
    backgroundColor: "#fff"
  },
  toolbarIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: '0 8px',
    ...theme.mixins.toolbar,
  },
  appBar: {
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
  },
  twitblue: {
    backgroundColor: "#1DA1F2",
    color: 'white',
    height: '950px',
  },
  white: {
    backgroundColor: "white",
    color: 'white',
    height: '50%',
  },
  twitgrey: {
    backgroundColor: "#E1E8ED",
    height: "700px",
    borderBottom: "3px solid #fff"
  },
  twitgreyMini: {
    backgroundColor: "#E1E8ED",
    height: "20%",
  },
  twitgreyFull: {
    backgroundColor: "#E1E8ED",
    height: "100%",
  },
  appBarShift: {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  menuButton: {
    marginRight: 36,
    color: "rgba(0, 0, 0, 0.54)"
  },
  menuButtonHidden: {
    display: 'none',
  },
  title: {
    flexGrow: 1,
  },
  drawerPaper: {
    position: 'relative',
    whiteSpace: 'nowrap',
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  },
  drawerPaperClose: {
    overflowX: 'hidden',
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    width: theme.spacing(7),
    [theme.breakpoints.up('sm')]: {
      width: theme.spacing(9),
    },
  },
  appBarSpacer: theme.mixins.toolbar,
  content: {
    flexGrow: 1,
    height: '100vh',
    overflow: 'auto',
  },
  container: {
    paddingTop: theme.spacing(4),
    paddingBottom: theme.spacing(4),
  },

  footer: {
    clear: 'both',
    position: 'relative',
    height: '200px',
    marginTop: '-1100px',
  },

  paper: {
    padding: theme.spacing(2),
    display: 'flex',
    overflow: 'auto',
    flexDirection: 'column',
  },

  fixedHeight: {
    height: 240,
  },
  buttonStyle: {
    backgroundColor: "#fff",
    margin: "1%",
    color: "rgb(29, 161, 242)",
    font: "400 15px/1.5 'Ubuntu', sans-serif",
  },
  cardStyle: {
    width: "500px"
  },
  center: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  ubuntuFont: {
    font: "400 25px/1.5 'Ubuntu', sans-serif",
    color: "rgb(29, 161, 242)"
  },
  ubuntuTitleFont: {
    font: "400 45px/1.5 'Ubuntu', sans-serif",
  }
}));

function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}

export default function Dashboard() {

  const [curPage, setCurPage] = useState("home");

  const [curTitle, setCurTitle] = useState("");

  //const prevPage = usePrevious(curPage);

  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const history = useHistory();

  const handleAbout = () => {
    history.push("/about")
  }

  const handleHome = () => {
    history.push("/")
    setCurPage("home");
    setCurTitle("")
  }

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleDrawerClose = () => {
    setOpen(false);
  };


  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);

  const spacer = <p className={classes.appBarSpacer}></p>

  const homePage = (
    <main className={classes.content}>
      <div className={classes.appBarSpacer} />
      {/* main page content = Hot Topics Start */}
      {/* {Hot} */}
      <div className={classes.twitgrey}>
        {spacer}
        {spacer}
        <img
          src={twit}
          height="200"
          width="200"
        />
        <Typography style={{ "color": "#1DA1F2" }} component="h1" variant="h2" color="initial" noWrap className={classes.ubuntuTitleFont}>
          TwitTrends
    </Typography>

        <Typography style={{ "color": "#1DA1F2" }} component="h1" variant="h5" color="initial" noWrap className={classes.ubuntuFont}>
          Sentiment. Simplified.
    </Typography>
        <Button variant="contained" onClick={goToInfo} className={classes.buttonStyle}>Learn more</Button>

      </div>
      <div id={"info"} className={classes.twitblue}>
        {spacer}
        <Typography component="h1" variant="h3" color="initial" noWrap className={classes.ubuntuTitleFont}>
          What does TwitTrends do?
    </Typography>
        {spacer}

        <Grid style={{ height: "75%" }} container spacing={1}>
          <Grid container item xs={12} spacing={3}>
            <Grid item className={classes.center} xs={6}>
              <Card className={classes.cardStyle}>
                <CardContent>
                  <Typography className={classes.ubuntuFont} color="textSecondary" gutterBottom>
                    Pulls real-time and historical tweets from Twitter
              </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item className={classes.center} xs={6}>
              <FontAwesomeIcon icon={faWindowRestore} size="7x" />
            </Grid>
          </Grid>
          <Grid container item xs={12} spacing={3}>
            <Grid className={classes.center} item xs={6}>
              <FontAwesomeIcon icon={faLaptopCode} size="7x" />
            </Grid>
            <Grid item className={classes.center} xs={6}>
              <Card className={classes.cardStyle}>
                <CardContent>
                  <Typography className={classes.ubuntuFont} color="textSecondary" gutterBottom>
                    Uses machine learning to score tweet sentiments from 0 to 1
              </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
          <Grid container item xs={12} spacing={3}>
            <Grid item className={classes.center} xs={6}>
              <Card className={classes.cardStyle}>
                <CardContent>
                  <Typography className={classes.ubuntuFont} color="textSecondary" gutterBottom>
                    Displays sentiment trends over time on hot topics
              </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid className={classes.center} item xs={6}>
              <FontAwesomeIcon icon={faChartLine} size="7x" />
            </Grid>
          </Grid>
        </Grid>

      </div>
      {/* {spacer}
    <br />
    <br /> */}

      {/* <Typography style={{minWidth: "50px", minHeight:"50px"}} component="h1" variant="h3" color="initial" noWrap className={classes.title}>
      sentiment analysis. real tweets.
    </Typography> */}

      {/* <div className={classes.twitgreyMini}> */}
      {/* {spacer} */}
      {/* <Typography style={{"textAlign": "right", "color": "#1DA1F2" }} component="h1" variant="h4" color="initial" noWrap className={classes.title}>
      expand tabs to begin
    </Typography> */}
      {/* </div> */}
      {/* <div className={classes.footer}></div> */}


      {/* <Container maxWidth="lg" className={classes.container} style={{ "height": "800px" }}> */}
      {/* {lineGraph} */}
      {/* {Hot} */}
      {/* </Container> */}

      {/* main page content = Hot Topics End */}
    </main>
  )

  function goToInfo() {
    window.location = "#info";
  }

  let curRender;

  let tweetsPage = (
    <Tweets />
  )

  let dailyPage = (
    <Daily />
  )

  let monthlyPage = (
    <Monthly />
  )

  let yearlyPage = (
    <Yearly />
  )

  switch (curPage) {
    case "home":
      curRender = homePage;
      break;
    case "tweets":
      curRender = tweetsPage;
      break;
    case "daily":
      curRender = dailyPage;
      break;
    case "monthly":
      curRender = monthlyPage;
      break;
    case "yearly":
      curRender = yearlyPage;
      break; 
  }

  return (
    <div className={classes.root}>
      <CssBaseline />
      <AppBar position="absolute" className={clsx(classes.appBar, open && classes.appBarShift)}>
        <Toolbar className={classes.toolbar}>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            className={clsx(classes.menuButton, open && classes.menuButtonHidden)}
          >
            <MenuIcon />
          </IconButton>
          <IconButton onClick={handleHome} edge="start" className={classes.menuButton} color="inherit" aria-label="menu">
            <img
              src={twit}
              height="52"
              width="52"
            />
          </IconButton>
          <Typography variant="h6" className={classes.ubuntuFont}>
            {curTitle}
          </Typography>
          <Typography component="h1" variant="h6" color="inherit" noWrap className={classes.title}>
          </Typography>
          <IconButton style={{ color: "rgba(0, 0, 0, 0.54)" }} onClick={handleAbout} color="inherit">
            <InfoOutlinedIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        classes={{
          paper: clsx(classes.drawerPaper, !open && classes.drawerPaperClose),
        }}
        open={open}
      >
        <div className={classes.toolbarIcon}>
          <IconButton onClick={handleDrawerClose}>
            <ChevronLeftIcon />
          </IconButton>
        </div>
        <Divider />
        <TabList history={history} setCurPage={setCurPage} setCurTitle={setCurTitle}/>
      </Drawer>
      {/* main content begins */}
      <div className={classes.content}>
        {curRender}
      </div>
      {/* main content ends */}
    </div>
  );
}