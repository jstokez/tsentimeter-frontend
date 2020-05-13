import React, { useState, useEffect } from 'react';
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
import Chart from './Chart';
import Deposits from './Deposits';
import Orders from './Orders';
import twit from './twittrends_icon.png';
import { useHistory } from 'react-router-dom';
import { ResponsiveLine } from '@nivo/line';

import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import StartPage from '../Home/StartPage';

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
    height: '10%',
  },
  white: {
    backgroundColor: "white",
    color: 'white',
    height: '50%',
  },
  twitgrey: {
    backgroundColor: "#E1E8ED",
    height: "84%",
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
}));

export default function Dashboard() {
  const classes = useStyles();
  const [open, setOpen] = useState(false);
  const history = useHistory();

  const handleAbout = () => {
    history.push("/about")
  }

  const handleHome = () => {
    history.push("/")
  }

  const handleDrawerOpen = () => {
    setOpen(true);
  };
  const handleDrawerClose = () => {
    setOpen(false);
  };


  const fixedHeightPaper = clsx(classes.paper, classes.fixedHeight);

  // Template, has good grid could possibly use for homepage
  const Hot = (
    <Container maxWidth="lg" className={classes.container}>
      <Grid container spacing={3}>
        {/* Chart */}
        <Grid item xs={12} md={8} lg={9}>
          <Paper className={fixedHeightPaper}>
            <Chart />
          </Paper>
        </Grid>
        {/* Recent Deposits */}
        <Grid item xs={12} md={4} lg={3}>
          <Paper className={fixedHeightPaper}>
            <Deposits />
          </Paper>
        </Grid>
        {/* Recent Orders */}
        <Grid item xs={12}>
          <Paper className={classes.paper}>
            <Orders />
          </Paper>
        </Grid>
      </Grid>
      <Box pt={4}>
        <Copyright />
      </Box>
    </Container>
  )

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
    },
    {
      "id": "us",
      "color": "hsl(335, 70%, 50%)",
      "data": [
        {
          "x": "plane",
          "y": 91
        },
        {
          "x": "helicopter",
          "y": 247
        },
        {
          "x": "boat",
          "y": 51
        },
        {
          "x": "train",
          "y": 149
        },
        {
          "x": "subway",
          "y": 111
        },
        {
          "x": "bus",
          "y": 47
        },
        {
          "x": "car",
          "y": 22
        },
        {
          "x": "moto",
          "y": 237
        },
        {
          "x": "bicycle",
          "y": 125
        },
        {
          "x": "horse",
          "y": 48
        },
        {
          "x": "skateboard",
          "y": 247
        },
        {
          "x": "others",
          "y": 178
        }
      ]
    },
    {
      "id": "germany",
      "color": "hsl(342, 70%, 50%)",
      "data": [
        {
          "x": "plane",
          "y": 154
        },
        {
          "x": "helicopter",
          "y": 1
        },
        {
          "x": "boat",
          "y": 192
        },
        {
          "x": "train",
          "y": 294
        },
        {
          "x": "subway",
          "y": 64
        },
        {
          "x": "bus",
          "y": 155
        },
        {
          "x": "car",
          "y": 246
        },
        {
          "x": "moto",
          "y": 123
        },
        {
          "x": "bicycle",
          "y": 190
        },
        {
          "x": "horse",
          "y": 287
        },
        {
          "x": "skateboard",
          "y": 222
        },
        {
          "x": "others",
          "y": 85
        }
      ]
    },
    {
      "id": "norway",
      "color": "hsl(128, 70%, 50%)",
      "data": [
        {
          "x": "plane",
          "y": 252
        },
        {
          "x": "helicopter",
          "y": 234
        },
        {
          "x": "boat",
          "y": 167
        },
        {
          "x": "train",
          "y": 152
        },
        {
          "x": "subway",
          "y": 251
        },
        {
          "x": "bus",
          "y": 152
        },
        {
          "x": "car",
          "y": 228
        },
        {
          "x": "moto",
          "y": 123
        },
        {
          "x": "bicycle",
          "y": 272
        },
        {
          "x": "horse",
          "y": 138
        },
        {
          "x": "skateboard",
          "y": 242
        },
        {
          "x": "others",
          "y": 284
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
  const spacer = <p className={classes.appBarSpacer}></p>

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
          <Typography component="h1" variant="h6" color="inherit" noWrap className={classes.title}>
          </Typography>
          <IconButton onClick={handleAbout} color="inherit">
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
        <TabList history={history} />
      </Drawer>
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
          <Typography style={{ "color": "#1DA1F2" }} component="h1" variant="h2" color="initial" noWrap className={classes.title}>
            TwitTrends
          </Typography>

          <Typography style={{ "color": "#1DA1F2" }} component="h1" variant="h5" color="initial" noWrap className={classes.title}>
            Sentiment. Simplified.
          </Typography>

        </div>
        <div className={classes.twitblue}></div>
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
        <div className={classes.footer}></div>


        <Container maxWidth="lg" className={classes.container} style={{ "height": "800px" }}>
          {/* {lineGraph} */}
          {/* {Hot} */}
        </Container>
        {/* main page content = Hot Topics End */}
      </main>
    </div>
  );
}